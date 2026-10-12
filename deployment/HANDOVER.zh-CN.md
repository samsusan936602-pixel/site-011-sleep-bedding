# JANI ZORVEX 部署与邮件交接

域名： https://janizorvex.com ；公司：JANI ZORVEX INC。

## Gmail 手动设置

登录 kerron040@gmail.com → 设置 → 查看所有设置 → 账号和导入 → 以其他地址发送 → 添加其他电子邮件地址。

- 名称：JANI ZORVEX Support
- 发信地址与回复地址：support@janizorvex.com
- SMTP 主机：smtp-relay.brevo.com
- 端口：587
- 加密：TLS / STARTTLS
- SMTP 用户名：bac58d001@smtp-brevo.com
- 密码：Brevo → SMTP & API → SMTP → 创建 SMTP Key。不要填写 API Key 或 Gmail 密码。
- 在 Gmail 收到 support 地址的验证邮件后，点击链接或输入验证码。按需将 support 设为默认发件地址，并选择从收件地址回复。

依据：[Brevo SMTP](https://developers.brevo.com/docs/smtp-integration)、[Gmail 官方设置](https://support.google.com/mail/answer/22370?hl=en)。

**后续兼容性：Google 官方公告自 2027 年 1 月起停止第三方邮箱地址的 Send as。届时需改用支持 Brevo SMTP 的邮件客户端，或单独规划 Google Workspace/完整邮箱服务迁移；本次没有擅自改动架构。**

## 收发信状态

- 收信：support@janizorvex.com → Cloudflare Email Routing → kerron040@gmail.com。目标邮箱已验证，专用规则启用。Catch-all 未启用。
- 发信：Gmail → Brevo SMTP；域名认证成功，Brevo 发件人 support@janizorvex.com 为 active。
- Brevo 两条 DKIM、所有权记录、DMARC 的 status 均为 true。
- 实际 Gmail SMTP 认证由用户完成。尚未验证真实邮件收件箱落点或邮件评级，不把 DNS 验证当作实际投递成功。

## 完整 DNS 记录

| 类型 | 名称 | 内容 | 优先级 |
|---|---|---|---|
| A | janizorvex.com | `47.85.106.42` | — |
| CNAME | brevo1._domainkey.janizorvex.com | `b1.janizorvex-com.dkim.brevo.com` | — |
| CNAME | brevo2._domainkey.janizorvex.com | `b2.janizorvex-com.dkim.brevo.com` | — |
| CNAME | www.janizorvex.com | `janizorvex.com` | — |
| MX | janizorvex.com | `route3.mx.cloudflare.net` | 41 |
| MX | janizorvex.com | `route2.mx.cloudflare.net` | 11 |
| MX | janizorvex.com | `route1.mx.cloudflare.net` | 64 |
| TXT | cf2024-1._domainkey.janizorvex.com | `"v=DKIM1; h=sha256; k=rsa; p=MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAiweykoi+o48IOGuP7GR3X0MOExCUDY/BCRHoWBnh3rChl7WhdyCxW3jgq1daEjPPqoi7sJvdg5hEQVsgVRQP4DcnQDVjGMbASQtrY4WmB1VebF+RPJB2ECPsEDTpeiI5ZyUAwJaVX7r6bznU67g7LvFq35yIo4sdlmtZGV+i0H4cpYH9+3JJ78k" "m4KXwaf9xUJCWF6nxeD+qG6Fyruw1Qlbds2r85U9dkNDVAS3gioCvELryh1TxKGiVTkg4wqHTyHfWsp7KD3WQHYJn0RyfJJu6YEmL77zonn7p2SRMvTMP3ZEXibnC9gz3nnhR6wcYL8Q7zXypKTMD58bTixDSJwIDAQAB"` | — |
| TXT | _dmarc.janizorvex.com | `v=DMARC1; p=none; rua=mailto:rua@dmarc.brevo.com` | — |
| TXT | janizorvex.com | `brevo-code:54151220979f02a8c49f9b9ecd0cce24` | — |
| TXT | janizorvex.com | `"v=spf1 include:_spf.mx.cloudflare.net ~all"` | — |

所有邮件记录仅 DNS；网站 A 和 www CNAME 已开启 Cloudflare 代理。网站 TLS 模式为 Full (strict)。最终状态见 dns-records.json。

SPF 仅有一条：`v=spf1 include:_spf.mx.cloudflare.net ~all`。Brevo 此账户使用共享发信设施，实际 API 没有要求根域名 SPF include；不会另加一条 SPF 或修改收信用 MX。[Brevo 官方说明](https://help.brevo.com/hc/en-us/articles/12163873383186-Authenticate-your-domain-with-Brevo-Brevo-code-DKIM-DMARC) 明确常规认证不要求 SPF/MX，发信域名对齐通过 DKIM。

DMARC 当前 `p=none` 为监测策略，报告发送至 Brevo 指定汇总地址。待真实发信验证后可另行评估收紧策略。

## 站点与数据

- 101 个产品、1,887 个规格，全部可选择、加购；现有真实产品资料和价格保留。
- 支付图标保留；结账可填写联系/配送资料并核对，末步停用付款。没有收款渠道、银行卡采集、假订单或假付款成功。
- 注册/登录完全在当前浏览器执行，不连接认证后端。资料存在 localStorage，密码使用 PBKDF2-SHA256、600000 次迭代、随机盐派生；会话存在 sessionStorage。
- 本地账户不构成服务端身份认证，不能跨设备同步或通过邮箱找回。清除浏览器数据会删除账户和购物车，账户页可删除当前资料。
- 联系表单打开顾客邮箱客户端，需由顾客发送。已移除假订阅成功与虚构客服电话。
- SSN、出生日期、个人住址、银行资料、平台密钥没有加入网站。

## 服务器与隔离

- 服务器：47.85.106.42；本站用户：janizorvex。
- 应用：`/srv/janizorvex/current` → 版本目录；独立 runtime：`/opt/janizorvex/runtime/current`。
- 仅监听 `127.0.0.1:3211`，Nginx 根据域名分流；另一网站使用 3210。
- 独立服务：`janizorvex.service`，开机启动、失败重启，512 MiB 内存上限；与其他站点共享 CPU/内存，未来加站前仍需检查容量。
- Nginx：`/etc/nginx/conf.d/janizorvex.conf`；日志：`/var/log/nginx/janizorvex.access.log` 和 `.error.log`。
- 证书：`/etc/letsencrypt/live/janizorvex.com/`，初次到期 2026-12-22。Certbot 续期通过现有定时器；ACME webroot：`/var/www/janizorvex-acme`。
- 部署源代码只包含应用必需文件；抓取脚本、原始导入文件、浏览器测试资料不进入公开站点。

## 维护与回滚

```bash
systemctl status janizorvex --no-pager
journalctl -u janizorvex -n 100 --no-pager
systemctl restart janizorvex
nginx -t
systemctl reload nginx
certbot renew --cert-name janizorvex.com --dry-run
```

后续发布：先将应用必需目录 app/components/config/lib/public 与 package.json、package-lock.json、next.config.ts、tsconfig.json、next-env.d.ts、postcss.config.mjs、eslint.config.mjs 打包为 janizorvex-source.tar.gz；将该包、release.sh、janizorvex.service、janizorvex.conf 上传到 /tmp，再运行 bash /tmp/release.sh。它先构建新版本并健康检查，再切换 Nginx。部署完成后清理该次临时上传文件。旧版本不会自动删除。回滚时将 `/srv/janizorvex/current` 指回已验证的上一版本，再重启本站服务；不要改动其他站点。上一版路径保存在 `/srv/janizorvex/backups/previous-release.txt`（首次部署没有上一应用版本）。

## 验证记录

- 本地注册/登录/退出/删除及错误密码等自动化测试通过。
- ESLint 0 errors；npm 依赖审计 0 已知漏洞。
- 公共 DNS 已解析出 Cloudflare MX、唯一 SPF、Brevo DKIM 和 DMARC；Brevo 返回 verified/authenticated=true。
- Linux 生产构建成功，131 个静态页面生成成功；现有图片和未使用导入的非阻断 lint 警告仍保留。
- 本地 TypeScript 和已有首页图片/搜索脚本检查通过。
- 站点地图 116 个公开 URL 均返回 HTTP 200；全部 101 张产品主图 HEAD 检查通过。
- Cloudflare 代理与 Full (strict) 生效，HTTP 与 www 重定向到主站 HTTPS。模拟 Googlebot、GPTBot、ClaudeBot 请求通过 Cloudflare 均返回 200。
- 原有假认证接口 /api/auth/login 和 /api/auth/register 返回 404。
- certbot 对本站的模拟续期成功，续期定时器已启用，现有 Nginx deploy hook 在证书更新后重载。
- 另一站点 ericmavora.com 返回 200；其 Nginx 与 systemd 配置 SHA256 在部署前后保持一致。
- 运行版本：/srv/janizorvex/releases/20260923T134202Z；失败构建目录已移除。
- 浏览器实测注册、刷新保留账户、错误密码拒绝、正确密码登录通过；产品数量选择 2 后购物车准确保存 2 件。390px 手机首页和产品页无水平溢出。

## Gmail 完成后的实际收发验证

1. 使用另一个邮箱向 support@janizorvex.com 发送测试邮件，确认 kerron040@gmail.com 收到转寄。避免用目标 Gmail 给自己测试，部分邮箱可能合并或隐藏同一封邮件。
2. 在 Gmail 选择 support@janizorvex.com 为发件人，发往另一个邮箱。
3. 检查原始邮件 Authentication-Results：SPF、DKIM、DMARC 通过情况，DKIM 的 d= 应与 janizorvex.com 对齐。检查显示的 From 与 Reply-To，并回复确认回到 support 路由。
4. 记录实际收件箱/垃圾箱落点；投递声誉需要正常业务发信逐步建立，DNS 验证本身不代表评级满分。

共享账号中其他域名、发件人和转寄地址均未修改。

浏览器结账验收：联系信息 → 配送地址 → 订单核对完整走通；付款按钮停用，无银行卡字段，购物车没有被清空。390px 页面无水平溢出。

实测浏览器截图保存在 deployment/home-mobile.png、home-desktop.png、checkout-mobile.png。测试资料只在隔离的自动化浏览器中创建，不上传账户或订单后台；验收后清空本地存储并关闭该浏览器。
