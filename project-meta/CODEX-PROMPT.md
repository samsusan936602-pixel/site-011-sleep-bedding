你正在接手 Site-011 Nocturne 睡眠 & 床品配件独立站的后续开发和部署工作。

## 项目位置
D:\site-factory\sites\site-011-sleep-bedding\nextjs\

## 框架
Next.js 15 + React 19 + Tailwind v4 + Zustand 5 + Framer Motion 11

## 当前状态
- 30 路由全部 HTTP 200，构建通过（Next.js 15.5.22）
- 101 个真实睡眠/床品产品（4分类×24-26），全部 Shopify CDN 图片
  - weighted-blankets: 26（YNM加权毯变体拆分 + Puffy加权毯）
  - bedding-sheets: 24（YNM床单/被套/枕套 + Puffy床品）
  - mattresses-frames: 26（Puffy床垫/智能床/床架/可调底座）
  - throws-accessories: 25（含1个$4.99 Silk Sleep Mask Strap）
- 每个产品含 SKU + Materials + Specs + material+size变体分离
- 7天退货窗口（config/site.ts 的 returnsWindowDays）
- 美国市场，仅美国境内发货
- 政策页已对标头部 DTC 站（全部含物理地址）
  - Terms 31条（仲裁JAMS+FAA / 集体诉讼放弃 / 不可抗力 / UGC / Severability / Waiver / Entire Agreement / Survival / Assignment）
  - Privacy 19条（CCPA+CPRA / COPPA / CAN-SPAM / 72h数据泄露 / Do Not Sell独立条款+id=ccpa锚点 / Sale定义 / PCI）
  - Shipping 13条（PO Box / APO-FPO / HI-AK附加费 / 关税 / 延迟免责）
  - Returns 12条（7天窗口 / 换货 / 高价值$500+保险 / 损坏品48h）
  - Refund 12条（部分退款 / 换货差价 / 取消订单 / 5-10工作日）
  - Warranty 10条（按品类1年/30天 / 不可转让 / claim流程）
  - Cookie 9条（necessary-only / 无analytics / CCPA引用）
  - Prop65 8条（铅/镉 / 泡沫阻燃剂 / 丝绸染料 / OEHHA链接）
  - Accessibility 9条（WCAG 2.1 AA / ADA / 反馈机制）
- 设计：Cream #F5F0E8 + Navy #1B2A4E + Brass #B8860B / Lora + Mulish / Text-Driven Hero / Tag Cloud / List+Thumbnail
- 购物车和结账不需要登录（游客可完整流程）
- 登录/注册/账户页面完整（Mock auth store）
- 变体审计：101/101 material+size 分离
- 101项代码审计全 PASS，0 FAIL
- Checkout 无任何 demo 提示文本
- 含1个 $4.99 低价商品（Silk Sleep Mask Strap Replacement，划线价$7.99）
- 无社媒按钮（Footer/Header/产品页均无）

## dev server
端口 3211。启动前先杀旧进程：
taskkill /F /IM node.exe 2>$null
Start-Sleep -Seconds 5
Remove-Item -LiteralPath "D:\site-factory\sites\site-011-sleep-bedding\nextjs\.next" -Recurse -Force -ErrorAction SilentlyContinue
Start-Process -FilePath "node" -ArgumentList "node_modules/next/dist/bin/next","dev","-p","3211" -WindowStyle Hidden -WorkingDirectory "D:\site-factory\sites\site-011-sleep-bedding\nextjs"
首次编译需 60-90 秒。验证用 node http.get（不用 PowerShell Invoke-WebRequest，有代理问题）。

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
18. 必须包含1个 $3.99-$6.99 价格区间的商品（与产品相关，真实图片）
19. 无社媒按钮（Footer/Header/产品页均无社媒图标或链接）

## 交接文档
完整信息见 D:\site-factory\sites\site-011-sleep-bedding\HANDOFF.md

## 待办优先级
1. 补充公司资料（名称/地址/电话/邮箱/域名）→ 修改 config/site.ts
2. 接入真实支付（Stripe/PayPal）
3. 接入真实用户认证后端
4. 产品评价系统
5. AWS 部署（需 deploy-config.json + AWS 凭证 + 域名）
6. Google Search Console 提交 sitemap
7. 产品图片 next/image 优化
8. 运行 npx next build 验证生产构建

## 工厂级文档
- D:\site-factory\FACTORY-HANDOFF.md — 工厂交接文档
- D:\site-factory\BUILD-STANDARDS.md — 建站标准
- D:\site-factory\AGENT-SYSTEM.md — Agent 架构
- D:\site-factory\ERROR-LOG.md — 83条错误教训
