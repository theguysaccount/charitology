import { absolute } from './site';

export const LOCALE_CODES = ['es', 'pt', 'fr', 'de', 'ja', 'ko', 'hi', 'id', 'tr', 'zh'] as const;
export type LocaleCode = (typeof LOCALE_CODES)[number];

export interface CharitologyLocaleHub {
  code: LocaleCode;
  nativeName: string;
  title: string;
  description: string;
  eyebrow: string;
  headline: string;
  lead: string;
  ctaDiagnosis: string;
  ctaIndex: string;
  ctaApi: string;
  sectionsHeading: string;
  note: string;
}

export const LOCALES: Record<LocaleCode, CharitologyLocaleHub> = {
  es: {
    code: 'es',
    nativeName: 'Español',
    title: 'Charitology en Español — La Ciencia de Hacer el Mayor Bien',
    description: 'Charitology estudia la filantropía como sistema: índice global de organizaciones benéficas, flujos de financiación, diagnóstico, herramientas gratuitas y API pública MCP.',
    eyebrow: 'Ciencia abierta de la filantropía · ES',
    headline: 'La ciencia de hacer el mayor bien.',
    lead: 'Charitology estudia hacia dónde fluye la generosidad, por qué fluye allí y cómo orientar los recursos desde los síntomas hasta las causas raíz con datos verificados de registros públicos.',
    ctaDiagnosis: 'Leer el diagnóstico (EN)',
    ctaIndex: 'Explorar Índice Global',
    ctaApi: 'API Pública y MCP',
    sectionsHeading: 'Secciones verificadas de Charitology',
    note: 'Todos los registros y metodologías se publican en inglés con citas a registros oficiales; este portal ofrece acceso directo verificado.',
  },
  pt: {
    code: 'pt',
    nativeName: 'Português',
    title: 'Charitology em Português — A Ciência de Fazer o Maior Bem',
    description: 'Charitology estuda a filantropia como sistema: índice global de instituições beneficentes, fluxos de financiamento, diagnóstico, ferramentas abertas e API pública MCP.',
    eyebrow: 'Ciência aberta da filantropia · PT',
    headline: 'A ciência de fazer o maior bem.',
    lead: 'Analise para onde flui a generosidade, quais incentivos orientam as doações e explore registros oficiais de instituições sem fins lucrativos em dezenas de jurisdições.',
    ctaDiagnosis: 'Ler o diagnóstico (EN)',
    ctaIndex: 'Explorar Índice Global',
    ctaApi: 'API Pública e MCP',
    sectionsHeading: 'Seções verificadas do Charitology',
    note: 'Todas as bases de dados e metodologias estão disponíveis em inglês com fontes primárias oficiais.',
  },
  fr: {
    code: 'fr',
    nativeName: 'Français',
    title: 'Charitology en Français — La Science de Faire le Plus Grand Bien',
    description: 'Charitology étudie la philanthropie comme système : index mondial des organismes de bienfaisance, flux de financement, diagnostic, outils ouverts et API MCP publique.',
    eyebrow: 'Science ouverte de la philanthropie · FR',
    headline: 'La science de faire le plus grand bien.',
    lead: 'Explorez comment s’oriente la générosité, comparez les registres officiels d’associations dans le monde entier et utilisez nos outils ouverts de recherche et d’API publique.',
    ctaDiagnosis: 'Lire le diagnostic (EN)',
    ctaIndex: 'Explorer l’Index Mondial',
    ctaApi: 'API Publique et MCP',
    sectionsHeading: 'Sections vérifiées de Charitology',
    note: 'Les registres complets et rapports de méthode sont publiés en anglais avec sources publiques vérifiables.',
  },
  de: {
    code: 'de',
    nativeName: 'Deutsch',
    title: 'Charitology auf Deutsch — Die Wissenschaft, das Größte Gute zu Tun',
    description: 'Charitology untersucht Wohltätigkeit als System: Global Charity Index, Finanzierungsflüsse, Diagnose, kostenlose Werkzeuge und offene MCP-API.',
    eyebrow: 'Offene Philanthropie-Forschung · DE',
    headline: 'Die Wissenschaft, das größte Gute zu tun.',
    lead: 'Untersuchen Sie, wohin Spenden fließen, welche Anreize das System steuern und vergleichen Sie offizielle Gemeinnützigkeitsregister weltweit über offene Daten und APIs.',
    ctaDiagnosis: 'Diagnose lesen (EN)',
    ctaIndex: 'Global Charity Index',
    ctaApi: 'Öffentliche API & MCP',
    sectionsHeading: 'Verifizierte Bereiche von Charitology',
    note: 'Alle Registerdaten und Methodikseiten werden auf Englisch mit offiziellen Primärquellen veröffentlicht.',
  },
  ja: {
    code: 'ja',
    nativeName: '日本語',
    title: 'Charitology 日本語 — 最大の善をなすための科学',
    description: 'Charitologyは慈善・フィランソロピーをシステムとして研究するオープンプロジェクトです。世界各国の慈善団体インデックス、資金フロー、無料ツール、公開MCP APIを提供。',
    eyebrow: 'オープンフィランソロピー科学 · JA',
    headline: '最大の善をなすための科学。',
    lead: '寄付や慈善資金がどこへ流れ、どのような仕組みで配分されるのかを公式登録データにもとづいて検証し、根本課題への効果的な支援を探求します。',
    ctaDiagnosis: '診断レポートを読む (EN)',
    ctaIndex: '世界慈善団体インデックス',
    ctaApi: '公開API & MCP',
    sectionsHeading: 'Charitology の主要セクション',
    note: '全データセットと一次資料リンクは英語版で公開されています。',
  },
  ko: {
    code: 'ko',
    nativeName: '한국어',
    title: 'Charitology 한국어 — 가장 큰 선을 행하는 과학',
    description: 'Charitology는 자선과 기부를 하나의 시스템으로 연구합니다. 글로벌 자선단체 인덱스, 자금 흐름, 진단 보고서, 무료 도구 및 공개 MCP API를 탐색하세요.',
    eyebrow: '오픈 자선 과학 프로젝트 · KO',
    headline: '가장 큰 선을 행하는 과학.',
    lead: '기부금이 어디로 흐르고 왜 그렇게 배분되는지 공식 공공 등록 데이터를 바탕으로 분석하며, 자선단체 조회 도구와 공개 API를 제공합니다.',
    ctaDiagnosis: '진단 보고서 읽기 (EN)',
    ctaIndex: '글로벌 자선 인덱스',
    ctaApi: '공개 API 및 MCP',
    sectionsHeading: 'Charitology 검증 섹션',
    note: '모든 원천 레지스트리 데이터와 방법론 문서는 영문 공식 출처와 함께 제공됩니다.',
  },
  hi: {
    code: 'hi',
    nativeName: 'हिन्दी',
    title: 'Charitology हिन्दी — अधिकतम भलाई करने का विज्ञान',
    description: 'Charitology दान और परोपकार को एक प्रणाली के रूप में अध्ययन करता है: ग्लोबल चैरिटी इंडेक्स, फंडिंग फ्लो, निदान, निःशुल्क उपकरण और सार्वजनिक MCP API।',
    eyebrow: 'ओपन फिलैंथ्रॉपी विज्ञान · HI',
    headline: 'अधिकतम भलाई करने का विज्ञान।',
    lead: 'जानें कि दान कहाँ प्रवाहित होता है, उसे कौन-से प्रोत्साहन दिशा देते हैं, और विश्व के आधिकारिक चैरिटी रजिस्ट्री डेटा व सार्वजनिक API का उपयोग करें।',
    ctaDiagnosis: 'निदान पढ़ें (EN)',
    ctaIndex: 'ग्लोबल चैरिटी इंडेक्स',
    ctaApi: 'पब्लिक API और MCP',
    sectionsHeading: 'Charitology के सत्यापित अनुभाग',
    note: 'सभी डेटासेट और आधिकारिक स्रोत लिंक अंग्रेज़ी संस्करण में प्रकाशित हैं।',
  },
  id: {
    code: 'id',
    nativeName: 'Bahasa Indonesia',
    title: 'Charitology Bahasa Indonesia — Ilmu Melakukan Kebaikan Terbesar',
    description: 'Charitology mempelajari filantropi sebagai sebuah sistem: Global Charity Index, arus pendanaan, diagnosis, perangkat gratis, dan API publik MCP.',
    eyebrow: 'Ilmu filantropi terbuka · ID',
    headline: 'Ilmu melakukan kebaikan terbesar.',
    lead: 'Telusuri ke mana aliran filantropi bergerak, insentif yang membentuknya, serta data resmi lembaga amal lintas yurisdiksi dan API terbuka kami.',
    ctaDiagnosis: 'Baca diagnosis (EN)',
    ctaIndex: 'Jelajahi Indeks Global',
    ctaApi: 'API Publik & MCP',
    sectionsHeading: 'Bagian terverifikasi di Charitology',
    note: 'Seluruh data registrasi dan metodologi lengkap dipublikasikan dalam bahasa Inggris dengan sumber resmi.',
  },
  tr: {
    code: 'tr',
    nativeName: 'Türkçe',
    title: 'Charitology Türkçe — En Büyük İyiliği Yapma Bilimi',
    description: 'Charitology hayırseverliği bir sistem olarak inceler: Küresel Hayır Kurumu Endeksi, fon akışları, teşhis, ücretsiz araçlar ve herkese açık MCP API.',
    eyebrow: 'Açık hayırseverlik bilimi · TR',
    headline: 'En büyük iyiliği yapma bilimi.',
    lead: 'Bağışların nereye ve neden aktığını resmi kamu kayıtlarıyla inceleyin; küresel hayır kurumu dizinini, fon akışı verilerini ve açık API’yi keşfedin.',
    ctaDiagnosis: 'Teşhisi oku (EN)',
    ctaIndex: 'Küresel Endeksi Keşfet',
    ctaApi: 'Açık API ve MCP',
    sectionsHeading: 'Charitology doğrulanmış bölümleri',
    note: 'Tüm kayıt verileri ve metodoloji belgeleri resmi kaynak bağlantılarıyla İngilizce olarak yayınlanır.',
  },
  zh: {
    code: 'zh',
    nativeName: '中文',
    title: 'Charitology 中文 — 成就最大善举的科学',
    description: 'Charitology 将慈善作为一个系统来研究：全球慈善机构名录索引、资金流向档案、系统诊断、免费工具及公开 MCP API。',
    eyebrow: '开放慈善系统研究 · ZH',
    headline: '成就最大善举的科学。',
    lead: '基于多国官方慈善登记记录，追踪善款流向、分析激励机制，并开放免费的慈善机构查询工具、结构化数据集与公开 MCP 接口。',
    ctaDiagnosis: '阅读系统诊断 (EN)',
    ctaIndex: '探索全球慈善索引',
    ctaApi: '公开 API 与 MCP',
    sectionsHeading: 'Charitology 核心验证板块',
    note: '全部原始登记数据集与方法论说明均以英文发布并附官方来源链接。',
  },
};

export function getHubHreflangs(site: URL | undefined): Record<string, string> {
  const map: Record<string, string> = {
    en: absolute('/', site),
  };
  for (const code of LOCALE_CODES) {
    map[code] = absolute(`/lang/${code}/`, site);
  }
  map['x-default'] = absolute('/', site);
  return map;
}
