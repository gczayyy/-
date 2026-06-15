/**
 * Social media & external channel configuration.
 *
 * ⚡ Fill in the real URLs below and the entire site (footer + Connect page
 * + social wall) will update automatically. No page code needs to change.
 *
 * Sourced from the weekly meeting minutes (周例会共享文档 HKMARISE).
 * Status reflects the situation as of June 2026:
 *  - Mainland side: building XHS / Douyin / WeChat OA + Channels / Bilibili.
 *  - HK/overseas side: Instagram / Facebook.
 */

export type SocialRegion = 'mainland' | 'hk';

export interface SocialChannel {
  id: string;
  /** Platform key, must match keys in messages JSON (social.platforms.*) */
  platform:
    | 'xhs'
    | 'douyin'
    | 'wechat-oa'
    | 'wechat-channels'
    | 'bilibili'
    | 'instagram'
    | 'facebook'
    | 'reading-club'
    | 'think-tank';
  region: SocialRegion;
  /** Display name override; falls back to platform label in messages. */
  name: string;
  /** Real URL once published. Use '#' as placeholder until ready. */
  url: string;
  /** Optional secondary handle/account name shown on the card. */
  handle?: string;
  /** Whether this channel is currently live. */
  live: boolean;
}

export const socialChannels: SocialChannel[] = [
  // ===== Mainland side (内地侧) =====
  {
    id: 'xhs-mainland',
    platform: 'xhs',
    region: 'mainland',
    name: '港漂生存指南',
    url: '#', // 官号待发布
    handle: '@HKMARISE',
    live: false,
  },
  {
    id: 'xhs-migrant',
    platform: 'xhs',
    region: 'mainland',
    name: '外劳互助专题',
    url: '#',
    live: false,
  },
  {
    id: 'douyin-mainland',
    platform: 'douyin',
    region: 'mainland',
    name: '中国香港万事通',
    url: '#',
    live: false,
  },
  {
    id: 'wechat-oa',
    platform: 'wechat-oa',
    region: 'mainland',
    name: '香港外劳生存指南',
    url: 'https://mp.weixin.qq.com/s/g6qvaBtKUmVWah-1ojl8KQ',
    handle: 'HKMARISE',
    live: true,
  },
  {
    id: 'wechat-channels',
    platform: 'wechat-channels',
    region: 'mainland',
    name: '微信视频号',
    url: '#',
    live: false,
  },
  {
    id: 'bilibili',
    platform: 'bilibili',
    region: 'mainland',
    name: 'B站官号',
    url: '#',
    live: false,
  },
  {
    id: 'reading-club',
    platform: 'reading-club',
    region: 'mainland',
    name: '学生读书会',
    url: '#',
    live: false,
  },

  // ===== HK / overseas side (香港侧 / 境外) =====
  {
    id: 'instagram',
    platform: 'instagram',
    region: 'hk',
    name: 'Instagram',
    url: '#',
    handle: '@hkmarise',
    live: false,
  },
  {
    id: 'facebook',
    platform: 'facebook',
    region: 'hk',
    name: 'Facebook',
    url: '#',
    live: false,
  },
  {
    id: 'think-tank',
    platform: 'think-tank',
    region: 'hk',
    name: '经纬智库',
    url: '#',
    live: false,
  },
];

/**
 * Key resources / downloads referenced in the meeting minutes.
 * Replace the placeholder URLs with the real share links.
 */
export const resources = {
  // 《外劳自我保护指南》 / 《赴港务工指南》 (Canva / Google Doc)
  migrantGuide: {
    'zh-HK': 'https://docs.google.com/document/d/1MA1260B8qM4WpvhefzbX8-0aKi5VrryK846wFkrwKd0/edit',
    'zh-CN': 'https://docs.google.com/document/d/1MA1260B8qM4WpvhefzbX8-0aKi5VrryK846wFkrwKd0/edit',
    en: '#',
  },
} as const;

/**
 * Embedded form share links (Feishu / Tencent Survey / etc).
 * Replace the '#' placeholders with the real form share URLs.
 * These are rendered inside an <iframe>, so use the embeddable share link form.
 */
export const forms = {
  // 入会申请 — Ordinary member HK$120/yr (charter Article 9)
  membership: '#',
  // 咨询 / 联系
  contact: '#',
  // 志愿者报名
  volunteer: '#',
  // 活动报名
  eventSignup: '#',
} as const;
