# XPlan 健身训练管理应用

React 19 + TypeScript + Vite 8（前端）/ Express 5 + MySQL（后端）

## 启动（本地开发）

```bash
# 前端
cd xplan && npm run dev        # http://localhost:5173

# 后端
cd server && npm run dev       # http://localhost:3001
```

## 构建与部署

```bash
cd xplan && npm run build      # 产物: xplan/dist/
cd server && npm run build     # 产物: server/dist/
```

## 关键约束

- **API 前缀**: `src/services/api.ts` 中 `API_BASE = '/xplan-api'`，**不能改回 `/api`**（线上 Nginx 该前缀留给 LIMS）
- **Vite proxy**: `vite.config.ts` 中 `'/xplan-api': 'http://localhost:3001'`
- **端口**: Express 跑 3001，不受 Nginx 直接暴露
- **数据库字段**: 登录/注册用 `phone`（不是 `username`），密码最少 6 位

## 线上环境

服务器 122.51.91.188，详见 [[xplan-deployment]] 记忆。
前端 URL: http://122.51.91.188/xplan/
API: http://122.51.91.188/xplan-api/

部署步骤：本地 build → 打包 dist → 上传 /www/wwwroot/xplan/ → pm2 restart xplan-server

## 项目结构

```
XPlan_System/
├── xplan/            # React 前端 (Vite)
│   └── src/
│       ├── services/    # api.ts（API_BASE）、auth.ts、sync.ts
│       ├── pages/       # 页面组件
│       └── utils/       # 工具函数
├── server/           # Express 后端
│   └── src/
│       ├── index.ts     # 入口，挂载 /api/auth、/api/data
│       ├── db.ts        # MySQL 连接池
│       └── routes/      # auth.ts、data.ts
└── docs/             # 设计文档
```
