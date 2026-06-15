/**
 * Site-wide configuration.
 * Update these values when basic facts about the association change.
 * Sourced from the HKMARISE charter (HKMARISE.docx).
 */

export const siteConfig = {
  name: {
    'zh-HK': '香港移民公義共融與社會平等協會',
    'zh-CN': '香港移民公义共融与社会平等协会',
    en: 'Hong Kong Migrant Association for Righteous Inclusion and Social Equality',
  },
  shortName: 'HKMARISE',
  // Chartered 2026-03-30 (charter Article 40)
  foundedDate: '2026-03-30',
  // Registered per Hong Kong Societies Ordinance (Cap. 151)
  registrationBasis: {
    'zh-HK': '香港《社團條例》（第151章）註冊社團',
    'zh-CN': '香港《社团条例》（第151章）注册社团',
    en: 'Registered society under Hong Kong Societies Ordinance (Cap. 151)',
  },
  // Registered address (charter Article 3)
  address: {
    'zh-HK': '九龍深水埗醫局街214-216號騰達樓216M',
    'zh-CN': '九龙深水埗医局街214-216号腾达楼216M',
    en: '216M, Tak Tat Building, 214-216 Yee Kuk Street, Sham Shui Po, Kowloon, Hong Kong',
  },
  // Email placeholder — replace with the real mailbox when available
  email: 'contact@hkmarise.org',
  // Default Open Graph / SEO description
  description: {
    'zh-HK':
      '香港移民公義共融與社會平等協會（HKMARISE）——服務新來港人士及弱勢社群，促進多元共融與本地融合。',
    'zh-CN':
      '香港移民公义共融与社会平等协会（HKMARISE）——服务新来港人士及弱势社群，促进多元共融与本地融合。',
    en: 'HKMARISE — serving newcomers and marginalized communities in Hong Kong, fostering inclusion and local integration.',
  },
} as const;
