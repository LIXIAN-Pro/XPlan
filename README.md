<p align="center">
  <img src="xplan/public/favicon.png" width="80" alt="XPlan Logo" />
</p>

<h1 align="center">XPlan</h1>
<p align="center">会思考的健身训练伴侣</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite" alt="Vite" />
  <img src="https://img.shields.io/badge/Express-5-000000?logo=express" alt="Express" />
  <img src="https://img.shields.io/badge/MySQL-8-4479A1?logo=mysql" alt="MySQL" />
  <img src="https://img.shields.io/badge/license-MIT-green" alt="License" />
</p>

---

## 简介

XPlan 是一款移动端优先的健身训练管理应用。它不只是一个训练记录本——它会**根据你的训练动作库自动生成每日计划**，追踪训练进度，计算饮食方案，帮助你完成从"今天练什么"到"怎么吃"的全流程管理。

**核心理念**：用最简单的操作，完成最完整的训练管理。

### 功能概览

| 功能 | 说明 |
|---|---|
| 🏋️ **训练计划** | 选择训练部位，自动匹配动作库，支持三分化/五分化训练自动识别 |
| ✅ **训练打卡** | 组数调节、间歇倒计时、有氧正计时、动作勾选，中途离开自动恢复 |
| 📊 **进度追踪** | 月历视图、训练历史、CSV 导出、训练天数统计 |
| 🏆 **个人记录** | 卧推/深蹲/硬拉/引体向上 PR 追踪 + 自定义项目 + 体重倍率 |
| 🥗 **饮食计算** | BMI + Mifflin-St Jeor 公式，增肌/减脂/减肥/维持 4 种方案，自动计算 |
| 🎨 **6 色主题** | Hermes / Charcoal / Bottega / Cartier / Tiffany / LV |
| 🌐 **多语言** | 中文 / English / 日本語 / 한국어 |
| 🔐 **账号系统** | 手机号注册登录，JWT 认证，数据云端同步 |

---

## 截图预览

<p align="center">
  <em>登录 · 首页 · 今日训练 · 训练打卡 · 进度追踪 · 饮食计算</em>
</p>

---

## 技术架构

```
┌─────────────────────────────────┐
│         用户浏览器               │
│   React 19 + TypeScript + Vite  │
│   localStorage (离线优先)       │
└──────────────┬──────────────────┘
               │ HTTP
               ▼
┌─────────────────────────────────┐
│         Nginx (反代)            │
│   /xplan     → 静态文件         │
│   /xplan-api → Express :3001    │
└──────────────┬──────────────────┘
               │
               ▼
┌─────────────────────────────────┐
│      Express 5 API 服务         │
│   JWT 鉴权 · RESTful 接口       │
└──────────────┬──────────────────┘
               │
               ▼
┌─────────────────────────────────┐
│         MySQL 8 数据库          │
│   users · user_config           │
│   training_records              │
└─────────────────────────────────┘
```

### 前端

- **React 19** + **TypeScript** — 类型安全的组件化开发
- **Vite 8** — 极速开发体验，构建产物 < 350KB (gzip)
- **React Router v7** — HashRouter 客户端路由
- **CSS Modules** — 零运行时，样式隔离
- **Inline SVG** — 全部图标手绘，无第三方 UI 库
- **localStorage 离线优先** — 无网络时正常使用，网络恢复自动同步

### 后端

- **Express 5** + **TypeScript** — 轻量 API 服务
- **JWT** — 30 天有效期，无状态认证
- **mysql2** — 原生 SQL，连接池管理
- **全量同步策略** — 登录拉取全量数据，保存时全量推送

### 数据同步

```
注册 → MySQL 写入 → 返回 JWT
登录 → MySQL 验证 → 返回 JWT + 全量数据 → localStorage
使用中 → 写 localStorage (即时) → 后台推 MySQL (静默)
跨设备 → 登录拉取最新数据覆盖本地
```

---

## 快速开始

### 环境要求

- Node.js ≥ 18
- MySQL ≥ 8.0
- npm ≥ 9

### 本地开发

```bash
# 1. 克隆项目
git clone https://github.com/<your-username>/XPlan_System.git
cd XPlan_System

# 2. 前端
cd xplan
npm install
npm run dev        # http://localhost:5173

# 3. 后端 (新终端)
cd server
npm install
# 修改 .env 中的数据库密码
npm run dev        # http://localhost:3001

# 4. 数据库初始化
mysql -u root -p xplan < server/init.sql
```

### 生产部署

```bash
# 构建前端
cd xplan && npm run build    # 输出到 dist/

# 构建后端
cd server && npm run build   # 输出到 dist/

# Nginx 配置参考 nginx.conf
# 使用 pm2 管理后端进程
pm2 start server/dist/index.js --name xplan-server
```

---

## 目录结构

```
XPlan_System/
├── xplan/                      # 前端
│   ├── src/
│   │   ├── pages/              # 11 个页面组件
│   │   │   ├── LoginPage/      # 登录注册
│   │   │   ├── HomePage/       # 首页指南
│   │   │   ├── TodayPage/      # 今日训练
│   │   │   ├── PlanPage/       # 训练打卡
│   │   │   ├── CardioTimerPage/# 有氧计时
│   │   │   ├── ExercisesPage/  # 训练动作
│   │   │   ├── DietPage/       # 饮食计算
│   │   │   ├── ProgressPage/   # 进度追踪
│   │   │   ├── RecordsPage/    # 个人记录
│   │   │   ├── SettingsPage/   # 设置
│   │   │   └── MePage/         # 个人页
│   │   ├── components/         # 通用组件
│   │   │   ├── Layout/         # 页面框架
│   │   │   ├── BottomBar/      # 底部导航
│   │   │   ├── Calendar/       # 月历
│   │   │   └── CountdownTimer/ # 倒计时
│   │   ├── services/           # API 通信层
│   │   ├── context/            # Theme + Language
│   │   ├── utils/              # 工具函数
│   │   ├── i18n/               # 4 语言翻译
│   │   ├── data/               # 动作/有氧数据
│   │   └── types/              # TypeScript 类型
│   └── vite.config.ts
│
├── server/                     # 后端
│   ├── src/
│   │   ├── index.ts            # Express 入口
│   │   ├── db.ts               # MySQL 连接池
│   │   ├── types.ts            # 共享类型
│   │   ├── middleware/auth.ts   # JWT 中间件
│   │   └── routes/
│   │       ├── auth.ts         # 注册/登录
│   │       └── data.ts         # 数据同步
│   ├── init.sql                # 数据库建表
│   └── .env.example
│
├── nginx.conf                  # Nginx 配置
└── README.md
```

---

## API 文档

| 方法 | 路径 | 鉴权 | 说明 |
|---|---|---|---|
| POST | `/xplan-api/auth/register` | 否 | 手机号注册 |
| POST | `/xplan-api/auth/login` | 否 | 密码登录 |
| GET | `/xplan-api/data/sync` | JWT | 拉取全量数据 |
| POST | `/xplan-api/data/sync` | JWT | 推送全量数据 |
| GET | `/xplan-api/data/records` | JWT | 拉取训练记录 |
| GET | `/xplan-api/health` | 否 | 健康检查 |

---

## 设计约束

- 移动端优先，最大宽度 430px 居中
- 纯黑背景 `#000000` + 6 色主题
- 无 `:hover` 伪类、无渐变、无 Emoji
- 所有图标 Inline SVG stroke 绘制
- 无第三方 UI 组件库（Ant Design / MUI 等）
- 弹窗 0.3s cubic-bezier 弹性动画

---

## 浏览器支持

iOS Safari 15+ · Android Chrome 90+ · Chrome / Firefox / Safari 最新版

---

## 许可

MIT License

---

<p align="center">
  <sub>Made with ❤️ by XPlan Dev</sub>
</p>
