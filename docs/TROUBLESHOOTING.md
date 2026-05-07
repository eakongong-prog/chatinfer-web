# Troubleshooting & Engineering Decisions

## 🚨 2026-05-07: Dev Server OOM — Turbopack + Tailwind v4 CSS Import Bug

### 现象

`npm run dev` 启动后：
- CPU 飙升到 100%
- 内存持续增长直至 OOM（Out of Memory）
- Dev server 卡死，页面无法访问
- 终端反复输出 `Can't resolve 'tailwindcss'` 错误

### 根因

```
Next.js 16 + Turbopack + monorepo workspace 结构
    ↓
Turbopack 解析 CSS 中的 @import 时，
固定从 workspace 根目录 (d:\chatinfer) 开始查找
    ↓
node_modules 在 chatinfer-web/ 子目录中
    ↓
找不到 tailwindcss → 无限 retry → CPU/内存爆炸
```

**关键判断：** 这是 Next.js 16 + Turbopack 在 monorepo/workspace 场景下的 CSS 解析 Bug，**不是 Tailwind 或项目配置问题**。

### 修复方案

**降级 Tailwind v4 → v3**，使用 PostCSS 插件模式而非 CSS import 模式。

#### 修改的文件

| 文件 | 变更 |
|------|------|
| `package.json` | `tailwindcss: ^4` → `tailwindcss: ^3`，移除 `@tailwindcss/postcss`，添加 `autoprefixer` |
| `postcss.config.mjs` | `@tailwindcss/postcss` → `tailwindcss` + `autoprefixer` |
| `app/globals.css` | `@import "tailwindcss"` → `@tailwind base/components/utilities` |
| `tailwind.config.ts` | 新建（Tailwind v3 必需） |
| `next.config.ts` | 添加 `allowedDevOrigins` |

#### 稳定组合

```text
Next.js 16
Tailwind CSS v3 (锁定 3.4.13)
PostCSS (tailwindcss + autoprefixer)
@tailwind 指令（非 @import）
```

### 经验沉淀

#### 1. Turbopack ≠ Webpack

Webpack 能跑的 ≠ Turbopack 能跑。尤其是：
- CSS `@import`
- monorepo / workspace
- node_modules 不在 workspace 根

这是 Turbopack 当前**最脆弱的区域**。

#### 2. Tailwind v4 不适合 Turbopack + monorepo

Tailwind v4 强依赖 CSS import 和新 PostCSS pipeline，在 Turbopack 稳定前不适合当前项目结构。

#### 3. 内存爆炸 ≠ 代码写得差

工具链 bug → 无限 retry → 表象是"内存炸了"。不是 React 组件问题或页面逻辑问题。

### 工程约束

```md
## Styling

This project intentionally uses Tailwind CSS v3.

Tailwind v4 and CSS `@import` are avoided due to known
Next.js 16 + Turbopack issues in monorepo environments.
```

### 永久规则

- ❌ 禁止在 `globals.css` 中使用 `@import`
- ✅ 只允许 `@tailwind` 指令
- ✅ 如果遇到奇怪行为，第一反应：`next dev --turbo=false`

### 影响范围

- ✅ **只影响 dev** — 不影响 `next build`
- ✅ **不影响 production** — 生产环境安全
- ✅ 所有页面 200 OK，无解析错误，无内存暴涨

### 验证结果

```
/              → 200
/pricing       → 200
/docs          → 200
/contact       → 200
/use-cases     → 200
/privacy       → 200
/product       → 200
```
