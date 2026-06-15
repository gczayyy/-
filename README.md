# HKMARISE 官网 / Official Website

> **香港移民公義共融與社會平等協會**
> *Hong Kong Migrant Association for Righteous Inclusion and Social Equality*

品牌官网 + 社媒导流站。基于章程（`HKMARISE.docx`）与周例会运营记录构建，三语（繁体 / 简体 / 英文），静态导出，部署到 Vercel。

---

## ✨ 特性

- **三语国际化**（`zh-HK` / `zh-CN` / `en`），默认繁体（符合章程第39条「以中文繁體字版本為準」）
- **品牌官网**：首页 / 关于我们 / 服务与项目 / 社媒矩阵 / 加入我们 / 联系我们
- **社媒导流**：小红书 / 抖音 / 微信公众号 + 视频号 / B站 / Instagram / Facebook / 读书会 / 智库
- **轻交互**：入会申请、咨询、活动报名（嵌入飞书 / 腾讯问卷表单，零后端）
- **响应式**：桌面 / 平板 / 移动端自适应
- **静态导出**：`output: 'export'`，零运维，Vercel 一键部署

---

## 🛠 技术栈

| 层 | 选型 |
|---|---|
| 框架 | Next.js 14 (App Router) + TypeScript |
| 样式 | Tailwind CSS |
| 国际化 | next-intl（路由式 `/zh-HK` `/zh-CN` `/en`）|
| 图标 | lucide-react + 自定义 SVG |
| 字体 | Noto Sans（SC / TC / Latin）|
| 表单 | iframe 嵌入（飞书 / 腾讯问卷）|
| 部署 | Vercel（静态导出）|

---

## 🚀 快速开始（本地预览）

```bash
# 1. 安装依赖（注意：不要在生产 NODE_ENV 下安装，否则会跳过 devDependencies）
npm install

# 2. 启动开发服务器
npm run dev
# 打开 http://localhost:3000  （会自动跳转到 /zh-HK）

# 3. 生产构建（生成静态文件到 .next/）
npm run build
```

> ⚠️ **Windows 环境注意**：如果你的 shell 全局设置了 `NODE_ENV=production`，
> `npm install` 会跳过 `tailwindcss` / `typescript` 等 `devDependencies`，导致构建失败。
> 安装与构建时请先清除该变量：
> ```cmd
> set NODE_ENV=
> npm install
> npx next build
> ```

---

## ☁️ 部署到 Vercel

1. 把本项目推到一个 **GitHub / GitLab / Bitbucket** 仓库。
2. 登录 [vercel.com](https://vercel.com) → **Add New Project** → 导入该仓库。
3. Vercel 会自动识别为 Next.js 项目，**Framework Preset** 选 `Next.js`，其余保持默认。
4. 点 **Deploy**，几十秒后即可通过 `https://<project>.vercel.app` 访问。
5. **绑定自定义域名**（可选）：Project Settings → Domains → 添加你的域名（如 `hkmarise.org`）。

> 在 Vercel 上无需额外配置环境变量；构建命令 `next build` 与输出目录 `.next` 均为默认值。

---

## 🎨 品牌设计系统

配色集中定义在 `tailwind.config.ts`，改一处全站生效：

| 角色 | 名称 | 色值 | 用途 |
|---|---|---|---|
| 主色 | 深海蓝 | `brand-deep` `#0E5C6B` | 导航、标题、品牌 |
| 副色 | 暖琥珀 | `amber-warm` `#E89B3C` | 强调、温暖 |
| 点缀 | 砖红 | `clay-red` `#C8553D` | CTA 按钮、力量 |
| 背景 | 暖白 | `cream` `#FAF7F2` | 页面背景 |
| 正文 | 炭灰 | `ink` `#2A2A2A` | 正文文字 |

字体：全站 **Noto Sans**（`globals.css` 顶部通过 Google Fonts 引入）。

---

## ✏️ 如何更新内容（无需懂代码）

### 1. 改文案（三语）
所有可见文字集中在三个 JSON 文件里，按语言分别编辑：
```
src/messages/zh-HK.json   ← 繁体中文（默认、权威版本）
src/messages/zh-CN.json   ← 简体中文
src/messages/en.json      ← 英文
```
改完保存 → 本地 `npm run dev` 预览 → push 到仓库即可（Vercel 自动重新部署）。

### 2. 填社媒账号真实链接
打开 `src/lib/social.ts`，把每个渠道的 `url: '#'` 替换为真实链接：
```ts
{
  id: 'xhs-mainland',
  platform: 'xhs',
  name: '港漂生存指南',
  url: 'https://www.xiaohongshu.com/user/profile/你的ID',  // ← 改这里
  live: true,   // ← 上线后改为 true
},
```
改完后，**首页社媒墙、Connect 页、Footer** 全站自动同步，无需改页面代码。

### 3. 接入表单（入会 / 咨询 / 志愿者 / 活动报名）
在飞书或腾讯问卷创建好表单，拿到「分享 / 嵌入链接」，填入 `src/lib/social.ts` 的 `forms`：
```ts
export const forms = {
  membership: 'https://your-feishu-form-share-link',  // 入会申请
  contact:    '...',                                   // 咨询
  volunteer:  '...',                                   // 志愿者
  eventSignup:'...',                                   // 活动报名
};
```
填好后，对应页面会从「表单即将上线」占位自动切换为真实表单。

### 4. 替换 Logo
正式社团 Logo 定稿后，只需替换 `src/components/Logo.tsx` 里的 SVG（`LogoMark` 函数），
保留 `className` 参数即可全站同步。favicon 在 `public/favicon.svg`。

### 5. 改注册信息 / 邮箱
编辑 `src/lib/config/site.ts`（注册地址、成立日期、邮箱等）。

---

## 📁 项目结构

```
hkmarise-website/
├─ src/
│  ├─ app/
│  │  ├─ [locale]/              # 三语路由
│  │  │  ├─ layout.tsx          # 根布局（Header/Footer/字体/Provider）
│  │  │  ├─ page.tsx            # 首页
│  │  │  ├─ about/page.tsx      # 关于我们
│  │  │  ├─ services/page.tsx   # 服务与项目
│  │  │  ├─ connect/page.tsx    # 社媒矩阵
│  │  │  ├─ join/page.tsx       # 加入我们
│  │  │  └─ contact/page.tsx    # 联系我们
│  │  ├─ globals.css            # 全局样式 + Tailwind
│  │  ├─ layout.tsx             # 根元数据
│  │  ├─ page.tsx               # / → 重定向到 /zh-HK
│  │  └─ not-found.tsx          # 404 页
│  ├─ components/               # UI 组件
│  │  ├─ Header.tsx / Footer.tsx / Logo.tsx
│  │  ├─ LanguageSwitcher.tsx   # 语言切换
│  │  ├─ PageHeader.tsx         # 子页头图
│  │  ├─ SocialIcon.tsx / ServiceIcon.tsx
│  │  ├─ EmbedForm.tsx          # 表单 iframe 封装
│  │  └─ home/                  # 首页各区块
│  ├─ i18n/
│  │  ├─ routing.ts             # 语种与路由配置
│  │  └─ request.ts             # next-intl 配置
│  ├─ messages/                 # 三语文案 JSON
│  │  ├─ zh-HK.json
│  │  ├─ zh-CN.json
│  │  └─ en.json
│  ├─ lib/
│  │  ├─ social.ts              # ⭐ 社媒链接 + 表单链接配置
│  │  └─ config/site.ts         # ⭐ 站点元信息（地址/邮箱/注册信息）
│  └─ middleware.ts             # locale 路由中间件
├─ public/
│  ├─ favicon.svg
│  └─ images/
├─ tailwind.config.ts           # ⭐ 配色 design tokens
├─ next.config.mjs              # next-intl 插件 + 静态导出
├─ tsconfig.json
└─ package.json
```

⭐ 标记的文件是你后续最常需要编辑的「配置入口」。

---

## 🌍 路由与语种

- 默认语：**`zh-HK`**（繁体）—— 符合章程第39条。
- 路由前缀：`/zh-HK`、`/zh-CN`、`/en`，根路径 `/` 自动重定向到 `/zh-HK`。
- 语言切换器在右上角导航栏，切换无刷新、保留当前页面。
- 增删语种：编辑 `src/i18n/routing.ts` 的 `locales`，并在 `src/messages/` 新增对应 JSON。

---

## 📌 待补充（首版用占位，不阻塞上线）

| 项目 | 位置 | 现状 |
|---|---|---|
| 各社媒真实链接 | `src/lib/social.ts` | `#` 占位，待账号上线后填入 |
| 入会/咨询/志愿者表单链接 | `src/lib/social.ts` `forms` | `#` 占位，待飞书表单创建后填入 |
| 正式社团 Logo | `src/components/Logo.tsx` | SVG 占位（水+千帆意象）|
| 活动照片 / 配图 | `public/images/` | 用渐变与图标占位 |
| 自定义域名 | Vercel 项目设置 | 可先用 `*.vercel.app` 默认域名 |

---

## 📄 内容来源与合规

- 组织信息、宗旨、注册信息、组织架构取自 **HKMARISE 章程**（`HKMARISE.docx`，2026-03-30 通过）。
- 服务项目、社媒账号、活动动态取自 **周例会共享文档**（`周例会共享文档（HKMARISE）.docx`）。
- 全站底部含国安合规声明，符合章程第2、29、36 条要求。

---

## ❓ 常见问题

**Q: 构建报 `Cannot find module 'tailwindcss'`？**
A: 你的环境设了 `NODE_ENV=production`，导致 npm 跳过了 devDependencies。执行 `set NODE_ENV=` 后重新 `npm install`。

**Q: 改了文案但页面没变？**
A: 开发模式下保存文件会自动热更新；生产环境需要重新 `npm run build` 并重新部署（Vercel 会自动）。

**Q: 想加新的页面（比如「活动日历」）？**
A: 在 `src/app/[locale]/` 下新建文件夹与 `page.tsx`，复制现有页面的结构（记得调用 `setRequestLocale(locale)`），并在 `src/messages/*.json` 里添加对应文案。

---

**© 2026 香港移民公義共融與社會平等協會（HKMARISE）**
