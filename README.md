# OA 管理系统

基于 [vue-vben-admin](https://github.com/vbenjs/vue-vben-admin) v5 精简定制的 OA 办公系统前端,仅保留 Element Plus 版本,采用后端菜单权限模式。

## 技术栈

- Vue 3 + TypeScript + Vite
- Element Plus
- Pinia + Vue Router
- TailwindCSS
- Turbo + pnpm workspace (monorepo)

## 环境要求

- Node.js >= 20.12.0
- pnpm >= 10.0.0

## 快速开始

```bash
# 安装依赖
pnpm install

# 启动开发(同时启动前端与 mock 后端)
pnpm dev:ele
```

开发环境默认账号:

| 用户名 | 密码   | 角色       |
| ------ | ------ | ---------- |
| vben   | 123456 | 超级管理员 |
| admin  | 123456 | 管理员     |
| jack   | 123456 | 普通用户   |

## 常用命令

```bash
pnpm dev:ele      # 启动开发
pnpm build:ele    # 构建生产包
pnpm check:type   # 类型检查
pnpm lint         # 代码检查
pnpm test:unit    # 单元测试
```

## 目录结构

```
apps/
  web-ele/        # 主应用(Element Plus)
  backend-mock/   # Mock 后端(Nitro),开发期模拟接口
packages/         # 框架层:核心、组件、工具、语言包等
internal/         # 工程配置:lint、tsconfig、vite、tailwind
scripts/          # 内部 CLI(vsh、turbo-run)与部署脚本
```

## 权限说明

- 采用后端菜单模式(`accessMode: 'backend'`),登录后由 `/api/menu/all` 下发菜单并动态生成路由。
- 菜单数据可在「系统管理 → 菜单管理」维护;`type: 'button'` 节点仅作为权限码,不生成路由。
- 对接真实后端时,菜单接口返回结构参考 `apps/backend-mock/api/menu/all.ts`,页面组件路径使用相对 `src/views` 的形式(如 `/system/user/list`)。
