# JANI ZORVEX / Site-011

2026-10-12 本地项目清理前的完整业务文件备份。仓库为私有仓库，根目录直接是 Next.js 应用。

## 内容与恢复

- `app/`、`components/`、`config/`、`lib/`、`public/`：最新站点源码与产品数据。
- `deployment/`：部署脚本、Nginx/systemd 配置、DNS 记录、线上交接资料、验收截图和历史部署源包。
- `project-meta/`：原项目顶层文件、历史测试截图/日志与 SHA-256 文件清单。`HANDOFF.md` 为早期历史资料；线上部署说明以 `deployment/HANDOVER.zh-CN.md` 为准。
- `node_modules/`、`.next/` 和 TypeScript 构建缓存不备份，可重新生成。原 Git 历史保留在本仓库。
- 服务器私钥、平台令牌和个人凭证仅保留在原有本机凭证位置，未上传。

```powershell
git clone https://github.com/samsusan936602-pixel/site-011-sleep-bedding.git
cd site-011-sleep-bedding
npm ci
npm run dev
```

本地端口为 3211。生产构建使用 `npm run build`。当前线上网站为 https://janizorvex.com 。GitHub 修改不会自动发布到服务器；本次未添加自动部署。

## 从 GitHub 修改并部署

先克隆并修改源码、提交到仓库，再从所需提交部署。将应用必需目录 `app components config lib public` 与 `package.json package-lock.json next.config.ts tsconfig.json next-env.d.ts postcss.config.mjs eslint.config.mjs` 打包为 `janizorvex-source.tar.gz`。

通过已验证的服务器登录方式，将源包和本仓库的 `deployment/release.sh`、`deployment/janizorvex.service`、`deployment/janizorvex.conf` 上传到服务器 `/tmp/`，以管理员权限运行 `bash /tmp/release.sh`。发布前检查目标配置仍适用于当前服务器，并阅读交接文档。验证站点后清理本次上传的临时文件。

## 在服务器修改

部署交接记录：服务器 `47.85.106.42`；应用链接 `/srv/janizorvex/current`；版本目录 `/srv/janizorvex/releases/`；服务 `janizorvex.service`；运行用户 `janizorvex`；监听 `127.0.0.1:3211`。

先将当前源码复制到新的工作目录并修改，构建通过后发布到新版本目录，再切换 `current` 并重启本站服务。修改后应将对应源码同步回 GitHub，避免服务器与仓库出现两个不同版本。运行时使用 `.next/standalone`，仅改源码不会立即改变正在运行的网站。

回滚：依据 `/srv/janizorvex/backups/previous-release.txt` 指向已验证的上一版本，切换 `current` 并重启本站服务。共享服务器上的其他站点使用各自目录与服务。

## 本次访问验证

2026-10-12 公网站点返回 HTTP 200。本次使用本机默认 SSH 身份与 `aliyun_veltisnova_ed25519` 尝试登录 `root@47.85.106.42` 均被拒绝，因此未读取或修改服务器文件，也未确认当前服务器源码是否与该本地备份完全相同。后续服务器维护需要正确 SSH 身份或云控制台访问方式。
