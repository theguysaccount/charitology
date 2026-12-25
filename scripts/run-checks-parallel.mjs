// Runs the same checks as `npm run check`, several at a time.
//
//   node scripts/run-checks-parallel.mjs                every check
//   node scripts/run-checks-parallel.mjs --shard 1/2    half of them, for one of two CI machines
//   node scripts/run-checks-parallel.mjs --list         print the checks and stop
//
// package.json stays the only list of checks. This file expands its "check" script, so a
// check added there runs here too. Every check gets its own process, as it does in the
// serial chain. A failure does not stop the others: you see every failure in one run.
//
// A check must not write a file another check reads. Use mkdtemp for scratch files.
import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import { availableParallelism } from "node:os";
import { delimiter, dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { parseArgs } from "node:util";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

/** Expands "npm run a && node b.mjs" into the commands it finally runs, in order. */
export function expandScript(scripts, name, parents = []) {
  if (parents.includes(name)) throw new Error(`"${name}" runs itself: ${[...parents, name].join(" > ")}`);
  if (typeof scripts[name] !== "string") throw new Error(`package.json has no "${name}" script`);
  return scripts[name].split("&&").flatMap((part) => {
    const command = part.trim();
    if (!command) throw new Error(`"${name}" has an empty command`);
    const nested = /^npm run ([\w:.-]+)$/.exec(command);
    if (nested) return expandScript(scripts, nested[1], [...parents, name]);
    // Only "&&" chains can be split safely. Anything else must fail loudly, not run half.
    if (/[|;&<>`$()]/.test(command)) throw new Error(`Cannot run "${command}" from "${name}" in parallel`);
    return [command];
  });
}

/** Deals commands out in turn, so slow neighbours in the list land on different machines. */
export function pickShard(commands, shard = "1/1") {
  const match = /^([1-9]\d*)\/([1-9]\d*)$/.exec(shard);
  const [index, total] = match ? [Number(match[1]), Number(match[2])] : [];
  if (!match || index > total) throw new Error(`--shard must look like 1/2, not "${shard}"`);
  return commands.filter((_, position) => position % total === index - 1);
}

function run(command) {
  const started = performance.now();
  return new Promise((resolve) => {
    const output = [];
    const child = spawn(command, {
      cwd: root,
      shell: true,
      stdio: ["ignore", "pipe", "pipe"],
      env: { ...process.env, PATH: join(root, "node_modules", ".bin") + delimiter + process.env.PATH },
    });
    child.stdout.on("data", (chunk) => output.push(chunk));
    child.stderr.on("data", (chunk) => output.push(chunk));
    const finish = (reason) =>
      resolve({ command, reason, seconds: (performance.now() - started) / 1000, output: Buffer.concat(output).toString("utf8") });
    child.on("error", (error) => finish(error.message));
    // A signal (for example, out of memory) leaves code null. That is a failure too.
    child.on("close", (code, signal) => finish(code === 0 ? null : signal ? `killed by ${signal}` : `exit code ${code}`));
  });
}

export async function runAll(commands, workers, report = () => {}) {
  const queue = [...commands];
  const results = [];
  await Promise.all(
    Array.from({ length: Math.min(workers, queue.length) }, async () => {
      while (queue.length) {
        const result = await run(queue.shift());
        results.push(result);
        report(result, results.length);
      }
    }),
  );
  return results;
}

async function main(args) {
  // Throws on an unknown option, so a typo cannot quietly change what runs.
  const { values } = parseArgs({ args, options: { shard: { type: "string" }, list: { type: "boolean" } } });
  const { scripts } = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
  const every = expandScript(scripts, "check");
  const commands = pickShard(every, values.shard);
  if (values.list) return console.log(commands.join("\n"));

  const ci = process.env.GITHUB_ACTIONS === "true";
  const workers = availableParallelism();
  console.log(`Running ${commands.length} of ${every.length} checks, ${workers} at a time`);
  const started = performance.now();
  const results = await runAll(commands, workers, ({ command, reason, seconds, output }, done) => {
    const title = `${reason ? "FAIL" : "ok"} ${command} (${seconds.toFixed(1)}s) [${done}/${commands.length}]`;
    console.log(ci ? `::group::${title}\n${output}\n::endgroup::` : reason ? `${title}\n${output}` : title);
  });

  const slowest = [...results].sort((a, b) => b.seconds - a.seconds).slice(0, 15);
  console.log(`\nSlowest checks:\n${slowest.map((r) => `${r.seconds.toFixed(1).padStart(7)}s  ${r.command}`).join("\n")}`);
  const failed = results.filter((result) => result.reason);
  for (const { command, reason, output } of failed) {
    console.log(`\n${ci ? "::error::" : ""}${command} failed: ${reason}\n${output}`);
  }
  // Counting guards against a check that never reported back.
  if (results.length !== commands.length) throw new Error(`Only ${results.length} of ${commands.length} checks finished`);
  const total = ((performance.now() - started) / 1000).toFixed(1);
  console.log(`\n${commands.length - failed.length} passed, ${failed.length} failed in ${total}s`);
  if (failed.length) process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main(process.argv.slice(2));
