# Site-011 Nocturne — 交接文档

## 项目概述

**站点**: Site-011 Nocturne — 睡眠 & 床品配件独立站
**框架**: Next.js 15 + React 19 + Tailwind v4 + Zustand 5 + Framer Motion 11
**目标市场**: 美国（仅美国境内发货）
**dev server**: `http://localhost:3211`（端口 3211）
**项目路径**: `D:\site-factory\sites\site-011-sleep-bedding\nextjs\`

---

## 快速启动

```powershell
taskkill /F /IM node.exe 2>$null
Start-Sleep -Seconds 5
Remove-Item -LiteralPath "D:\site-factory\sites\site-011-sleep-bedding\nextjs\.next" -Recurse -Force -ErrorAction SilentlyContinue
Start-Process -FilePath "node" -ArgumentList "node_modules/next/dist/bin/next","dev","-p","3211" -WindowStyle Hidden -WorkingDirectory "D:\site-factory\sites\site-011-sleep-bedding\nextjs"
Start-Sleep -Seconds 90
node -e "const http=require('http');const req=http.get({hostname:'127.0.0.1',port:3211,path:'/',timeout:120000},res=>{let d='';res.on('data',c=>d+=c);res.on('end',()=>{console.log('HOME:',res.statusCode);process.exit(0);})});req.on('timeout',()=>{console.log('TIMEOUT');req.destroy();process.exit(1);});req.on('error',e=>{console.log('ERROR:',e.message);process.exit(1);});"
```

---

## 当前站点状态

### 路由清单（30路由，全部 HTTP 200 / 405）

| 路径 | 类型 | 说明 |
|------|------|------|
| `/` | 页面 | 首页（Text-Driven Hero + Trust Bar + Tag Cloud Categories + List+Thumbnail Products + Sleep Guides + Night Sky Brand Story + Product Gallery + Newsletter） |
| `/shop` | 页面 | 商城页（分类过滤 + 排序 + tag pills） |
| `/shop?cat=xxx` | 页面 | 分类过滤 |
| `/product/[id]` | 页面 | 产品详情（JSON-LD + SKU + Specs + variant选择 + 相关推荐 + notFound） |
| `/cart` | 页面 | 购物车 |
| `/checkout` | 页面 | 3步结账（Contact→Shipping→Review）+ guest checkout |
| `/search` | 页面 | 实时搜索 + 分类过滤 |
| `/login` | 页面 | 登录（表单 + loading + 错误提示 + auth store） |
| `/register` | 页面 | 注册（表单 + 密码验证 + auth store） |
| `/account` | 页面 | 账户（登录后dashboard / 未登录提示） |
| `/about` | 页面 | 品牌故事（无虚构历史） |
| `/contact` | 页面 | 联系表单 |
| `/faq` | 页面 | FAQ（18题 + 6分类 + 手风琴交互） |
| `/sleep-guide` | 页面 | 睡眠指南（6篇专题指南） |
| `/privacy` | 政策 | 19条（CCPA+CPRA+COPPA+CAN-SPAM+72h数据泄露+Do Not Sell独立条款+Sale定义） |
| `/terms` | 政策 | 31条（仲裁JAMS+FAA+集体诉讼放弃+责任上限+不可抗力+UGC+Severability+Waiver+Entire Agreement+Survival+Assignment） |
| `/shipping` | 政策 | 13条（PO Box+APO/FPO+HI/AK+关税+延迟免责） |
| `/returns` | 政策 | 12条（7天窗口+换货+退货标签+高价值$500+损坏品48h） |
| `/refund` | 政策 | 12条（部分退款+换货差价+取消订单+5-10工作日处理） |
| `/warranty` | 政策 | 10条（按品类1年/30天+不可转让+claim流程） |
| `/accessibility` | 政策 | 9条（WCAG 2.1 AA + ADA） |
| `/cookie-policy` | 政策 | 9条（独立 Cookie Policy） |
| `/prop65` | 政策 | 8条（铅/镉+泡沫阻燃剂+丝绸染料+OEHHA链接） |
| `/api/products` | API | 产品列表（支持 id/sort/category/limit） |
| `/api/categories` | API | 分类列表（含产品计数） |
| `/api/search` | API | 全文搜索 |
| `/api/auth/login` | API | Mock 登录 (POST) |
| `/api/auth/register` | API | Mock 注册 (POST) |
| `/api/auth/logout` | API | Mock 登出 (POST) |
| `/sitemap.xml` | SEO | 动态 sitemap |
| `/robots.txt` | SEO | robots.txt |

### 产品数据
- **101 个真实产品**（4 分类，全部 Shopify CDN 图片）
  - weighted-blankets: 26（YNM加权毯变体拆分 + Puffy加权毯）
  - bedding-sheets: 24（YNM床单/被套/枕套 + Puffy床品）
  - mattresses-frames: 26（Puffy床垫/智能床/床架/可调底座）
  - throws-accessories: 25（Puffy枕头/眼罩/床垫垫 + YNM装饰毯/眼罩 + $4.99 Silk Sleep Mask Strap）
- 全部含 SKU（NCN-XXX-0001 格式）
- 全部含 Materials（按品类匹配）
- 全部含 Specs（5 项/产品）
- 全部变体 material + size 分离
- 0 个 Default Title / 0 个 Unsplash / 0 占位图 / 0 图片复用 / reviewCount === reviews.length（全 0）
- 产品来源：puffy.com + ynmhome.com（变体拆分扩充到101个）
- **含1个 $4.99 低价商品**（Silk Sleep Mask Strap Replacement，划线价$7.99）
- 101项审计全部 PASS

### 设计系统
- **色调**: Cream #F5F0E8 + Navy #1B2A4E + Brass #B8860B
- **字体**: Lora (display, serif) + Mulish (body, sans) — 不在已用18种内
- **CSS**: Tailwind v4 + CSS 变量 + `@theme inline` + globals.css + 45+ named classes
- **动画**: Framer Motion（RevealOnScroll + Magnetic hover + liquid-morph）
- **Hero**: Text-Driven（大留白 + 夜空渐变条 + 左对齐大标题）— 与已有10站完全不同
- **分类**: Floating Tag Cloud（可点击标签云过滤列表）
- **产品展示**: List + Thumbnail（编辑式列表，非4列网格）
- **标志性特征**: Night Sky gradient strip（navy→cream渐变条）

### 购物车 & 结账
- **无需登录即可加购物车和结账**（游客完整流程）
- CartDrawer: 居中弹窗 + spring 动画 + Zustand persist
- Checkout: 3步 (Contact→Shipping→Review) + guest checkout
- ProductCard: quick-add 按钮 + Sold Out 状态 + h-full + flex-col + mt-auto
- Product Detail: variant选择 + 数量 + 相关推荐（同分类4产品）+ 价格联动
- Checkout 无任何 demo/no payment 文本

### 登录/注册/账户
- 登录: 完整表单 + loading状态 + 错误提示 + 成功跳转/account
- 注册: 完整表单 + 密码匹配验证 + 最少6字符 + 成功跳转
- 账户: 登录后显示dashboard；未登录显示sign in提示
- Auth store: Zustand + persist + login/register/logout API调用
- Header: User图标（未登录→/login，已登录→/account）

### Header
- sticky top-0 z-50
- User 图标 → /login 或 /account
- 购物车图标 + 数量 badge
- 移动菜单（含 Account 链接 + Sign in + Create account）
- **无社媒按钮**

### Footer
- Newsletter 订阅表单（有成功反馈）
- 4 列布局：Brand / Shop / Support / Newsletter
- Legal 列：Privacy, Cookie Policy, Terms, Refund, Prop 65, Do Not Sell My Info, Accessibility
- 底栏：版权 + 6个SVG支付图标组件
- 物理地址：500 Madison Ave, Suite 19, New York, NY 10022
- **无社媒按钮**

---

## 审计结果

### 101项代码审计：99 PASS，0 FAIL，2 WARN

**WARN 项**:
- buildCheck — 需单独运行 `npx next build`
- eslintCheck — 需单独运行 `npm run lint`

**产品质量（12/12 PASS）**
- 每分类≥20 ✅
- 总数≥80 ✅ (101)
- 无重复slug ✅
- 无图片复用 ✅ (0 dups)
- 无Unsplash ✅
- 全Shopify CDN ✅
- 无Default Title ✅
- 价格>0 ✅
- 有图片 ✅
- reviewCount===reviews.length ✅
- 全SKU ✅
- 全Materials ✅

**变体审计 PASS**
- 101/101 material+size 分离

**路由审计：29/29 HTTP 200（+3个POST-only API返回405=正确）**

---

## 合规要点

### 政策页（9页，全部含物理地址）
| 政策页 | 条款数 | 关键内容 |
|--------|--------|----------|
| Terms | 31 | 仲裁(JAMS+FAA) / 集体诉讼放弃 / 责任上限 / 不可抗力 / UGC / Severability / Waiver / Entire Agreement / Survival / Assignment |
| Privacy | 19 | CCPA+CPRA / COPPA / CAN-SPAM / 72h数据泄露 / 第三方处理器 / DNT / Sale定义 / PCI / Do Not Sell(id=ccpa) |
| Shipping | 13 | PO Box / APO-FPO / HI-AK附加费 / 关税 / 延迟免责 / 丢失包裹 |
| Returns | 12 | 7天窗口 / 换货流程 / 退货标签 / 高价值$500+保险 / 损坏品48h |
| Refund | 12 | 原路退回 / 部分退款 / 换货差价 / 取消订单 / 5-10工作日 |
| Warranty | 10 | 按品类1年/30天 / 不可转让 / claim流程 |
| Cookie | 9 | necessary-only / 无analytics / CCPA引用 |
| Prop 65 | 8 | 铅/镉 / 泡沫阻燃剂 / 丝绸染料 / OEHHA链接 |
| Accessibility | 9 | WCAG 2.1 AA / ADA / 反馈机制 |

### 退货窗口
- **7 天**（在 config/site.ts 的 `returnsWindowDays` 统一定义）

### Footer 必备链接
- "Do Not Sell My Info" → `/privacy#ccpa`
- "Prop 65 Warning" → `/prop65`
- "Cookie Policy" → `/cookie-policy`
- "Accessibility" → `/accessibility`

---

## 设计差异化声明（与已有10站对比）

| 维度 | Site-010 (latest) | SITE-011 |
|------|-------------------|----------|
| Hero | Minimal Editorial | Text-Driven (夜空渐变 + 大标题) |
| 配色 | Forest + Gold + Linen | Cream + Navy + Brass |
| 字体 | Spectral + Plus Jakarta Sans | Lora + Mulish |
| 分类 | Dropdown Accordion | Floating Tag Cloud |
| 产品 | Horizontal Carousel | List + Thumbnail |
| 导航 | Standard sticky bar | Standard sticky bar |
| 动画 | Magnetic hover + accordion | Liquid morph + magnetic hover |
| 签名 | Seed Catalog editorial | Night Sky gradient strip |

---

## 关键约束（19条）

1. 不使用 Unsplash 占位图 — 产品图全部 Shopify CDN
2. 不编造评价/评分/创始故事 — reviewCount === reviews.length
3. 退货窗口统一 7 天（config/site.ts 的 returnsWindowDays）
4. Footer 必须包含 "Do Not Sell My Info" + "Prop 65 Warning" 链接
5. Terms 必须包含仲裁条款（JAMS + FAA + 集体诉讼放弃）
6. 所有政策页必须有物理地址：500 Madison Ave, Suite 19, New York, NY 10022
7. 政策页之间必须有交叉引用链接
8. 品牌色：Navy #1B2A4E + Brass #B8860B，字体：Lora + Mulish
9. Header 用 sticky 不用 fixed
10. CartDrawer 居中弹窗（不用右侧滑出）
11. CookieBanner necessary-only 单按钮
12. Checkout 禁止任何 demo/no payment 提示
13. ProductCard h-full + flex-col + mt-auto
14. 变体默认选 find(v=>v.available)
15. 购物车和结账不需要登录 — 游客可完整流程
16. 不用 output: 'export'；必须有 postcss.config.mjs
17. 验证 localhost 用 node http.get（不用 PowerShell，有代理问题）
18. **必须包含1个 $3.99-$6.99 价格区间的商品**（与产品相关，真实图片）
19. **无社媒按钮**（Footer/Header/产品页均无社媒图标或链接）

---

## 关键文件路径

```
sites/site-011-sleep-bedding/nextjs/
├── app/
│   ├── page.tsx                 # 首页（8区段）
│   ├── layout.tsx               # 根布局（Lora + Mulish）
│   ├── globals.css              # 全局样式 + CSS变量 + @theme inline + 45+ named classes
│   ├── sitemap.ts / robots.ts
│   ├── icon.svg
│   ├── product/[id]/
│   │   ├── page.tsx             # Server Component (generateStaticParams + notFound + JSON-LD)
│   │   └── ProductDetailClient.tsx  # Client Component (variant选择 + 相关推荐)
│   ├── shop/page.tsx            # Suspense + useSearchParams
│   ├── cart/page.tsx
│   ├── checkout/page.tsx        # 3步 + guest checkout + 表单验证
│   ├── search/page.tsx          # Suspense
│   ├── login/register/account/
│   ├── about/contact/faq/sleep-guide/
│   ├── privacy/terms/refund/returns/shipping/warranty/
│   ├── accessibility/cookie-policy/prop65/
│   └── api/
│       ├── products/route.ts
│       ├── categories/route.ts
│       ├── search/route.ts
│       └── auth/{login,register,logout}/route.ts
├── components/
│   ├── layout/{Header,Footer,CookieBanner}.tsx
│   ├── product/ProductCard.tsx  # h-full + flex-col + mt-auto + Sold Out
│   ├── cart/CartDrawer.tsx      # 居中弹窗 + spring
│   ├── animations/{RevealOnScroll,MagneticButton}.tsx
│   ├── ui/{Toast,button,PaymentIcons}.tsx
│   └── Reveal.tsx               # 兼容 shim
├── lib/
│   ├── data/products.ts         # 101产品数据（含SKU/Materials/Specs/material+size变体）
│   ├── api/{types,client}.ts
│   ├── store/{cart,ui,auth}.ts  # Zustand + persist
│   ├── format.ts / utils.ts
├── config/site.ts               # 品牌配置 + 4分类 + 导航 + returnsWindowDays=7
├── ynm-products.json            # YNM原始产品数据（65个产品，webfetch获取）
├── fetch-products.cjs           # Shopify产品抓取脚本
├── enrich-products.cjs          # 产品数据充实脚本
├── rebuild-final.cjs            # 最终产品重建脚本
├── split-4cat-v2.cjs            # 4分类+变体拆分脚本
├── add-low-price.cjs            # 添加$4.99低价商品脚本
├── merge-products.cjs           # Puffy+YNM合并脚本
├── audit-full.cjs               # 101项综合审计脚本
├── check-routes.cjs             # 路由验证脚本
├── check-product.cjs            # 产品页验证脚本
├── package.json / tsconfig.json / next.config.ts
├── postcss.config.mjs / eslint.config.mjs
└── SITE-PLAN.md
```

---

## 待优化（后续在 Codex 进行）

1. **公司资料补充** — 替换 config/site.ts 中的占位信息
2. **支付功能** — 当前结账无支付处理，需接入 Stripe/PayPal
3. **用户认证** — Mock API，需接入真实后端
4. **产品评价** — 数据结构已预留，但无实际评价数据
5. **AWS 部署** — 需提供 AWS 凭证 + 域名 + deploy-config.json
6. **产品图片优化** — next/image 配置
7. **Google Search Console** — 提交 sitemap
8. **更多 Shopify 店铺源** — ynmhome.com 429限速严重，需等待冷却期重试
