# Todo App — 技术方案设计文档

> **基于 PRD v3.3 定稿**
> **日期**：2026-04-28
> **作者**：AI 代拟（用户授权按建议直接执行）

---

## 1. 设计决策记录

> 以下记录了技术设计过程中的每个关键决策、考量的备选方案和最终选择理由。

### 决策 1：前后端架构模式

| 方案 | 优点 | 缺点 |
|------|------|------|
| **A) 纯前端 SPA + localStorage** | 零后端，部署简单 | 无法跨设备，Phase 4 扩展困难 |
| **B) 前后端分离（React + Express + SQLite）** | 学习全栈，预留扩展性 | 复杂度稍高 |
| **C) 全栈框架（Next.js）** | SSR/SSG 能力 | 对 Todo App 过重，学习曲线陡 |

**✅ 选择 B** — 用户目标是学习全栈，纯前端达不到学习目的；Next.js 引入 SSR 概念不必要。React + Express + SQLite 是经典入门全栈组合，PRD 中也已提及。

### 决策 2：前端技术栈

| 方案 | 优点 | 缺点 |
|------|------|------|
| **A) Vite + React** | 快速 HMR，生态成熟 | — |
| **B) Vite + Vue** | 同样优秀 | 用户此前 brainstorming 已确认 React |

**✅ 选择 A** — 此前 brainstorming 中确认使用 React，保持一致。

### 决策 3：CSS 方案

| 方案 | 优点 | 缺点 |
|------|------|------|
| **A) CSS Modules** | 作用域隔离，零运行时 | 需建立设计 token |
| **B) Tailwind CSS** | 快速原型 | 类名冗长，学习曲线 |
| **C) Vanilla CSS** | 最基础，学习价值高 | 全局污染风险 |

**✅ 选择 A（CSS Modules）** — 此前 brainstorming 中确认使用 CSS Modules，兼顾学习价值和工程实践。

### 决策 4：数据库

| 方案 | 优点 | 缺点 |
|------|------|------|
| **A) SQLite（better-sqlite3）** | 零配置，文件级，适合单机 | 不支持并发写 |
| **B) PostgreSQL** | 生产级 | 需要装数据库服务 |
| **C) JSON 文件** | 最简单 | 无查询能力 |

**✅ 选择 A（SQLite）** — PRD 附录 Q1 已确认，单用户场景下 SQLite 完全够用，零配置。

### 决策 5：状态管理

| 方案 | 优点 | 缺点 |
|------|------|------|
| **A) React useState + useReducer** | 零依赖，适合小型应用 | 复杂化后需重构 |
| **B) Zustand** | 轻量，API 简洁 | 额外依赖 |
| **C) Redux Toolkit** | 生态最大 | 对 Todo App 过重 |

**✅ 选择 A** — MVP 仅 6 个功能，状态复杂度低。useReducer 管理 todos 数组足矣，Phase 2 如需升级再引入 Zustand。

---

## 2. 系统架构

```mermaid
graph LR
    subgraph 前端 - Vite + React
        UI[UI 组件层] --> STATE[状态管理 useReducer]
        STATE --> API_CLIENT[API Client fetch]
    end
    
    subgraph 后端 - Express
        ROUTER[路由层] --> CONTROLLER[控制器层]
        CONTROLLER --> DB[SQLite - better-sqlite3]
    end
    
    API_CLIENT -->|HTTP REST| ROUTER
```

**分层职责**：

| 层 | 职责 | 技术 |
|----|------|------|
| UI 组件 | 渲染、用户交互、事件处理 | React + CSS Modules |
| 状态管理 | Todo 列表的 CRUD 状态 | useReducer |
| API Client | HTTP 请求封装、错误处理 | fetch + 统一错误拦截 |
| 路由层 | URL → Controller 映射 | Express Router |
| 控制器层 | 业务逻辑、参数校验 | Express middleware |
| 数据层 | SQL 操作、数据持久化 | better-sqlite3 |

---

## 3. 数据模型

### 3.1 Todo 表

```sql
CREATE TABLE IF NOT EXISTS todos (
    id          TEXT PRIMARY KEY,    -- UUID v4
    text        TEXT NOT NULL,       -- 待办内容，最大 200 字符
    completed   INTEGER DEFAULT 0,  -- 0=未完成, 1=已完成
    created_at  TEXT DEFAULT (datetime('now')),
    updated_at  TEXT DEFAULT (datetime('now'))
);
```

**设计说明**：
- `id` 用 UUID 而非自增 — 前端可在创建时生成 ID，实现乐观更新
- `completed` 用 INTEGER 而非 BOOLEAN — SQLite 无原生布尔类型
- `created_at` / `updated_at` 为将来排序和归档预留

### 3.2 前端 Todo 类型

```typescript
interface Todo {
    id: string;
    text: string;
    completed: boolean;
    createdAt: string;    // ISO 8601
    updatedAt: string;
}
```

---

## 4. API 设计

### 4.1 RESTful 端点

| 方法 | 路径 | 功能 | 请求体 | 响应 |
|------|------|------|--------|------|
| GET | `/api/todos` | 获取全部 | — | `Todo[]` |
| POST | `/api/todos` | 新增 | `{ text: string }` | `Todo` |
| PATCH | `/api/todos/:id` | 更新（文本或状态） | `{ text?, completed? }` | `Todo` |
| DELETE | `/api/todos/:id` | 删除 | — | `{ success: true }` |

### 4.2 搜索和筛选

```
GET /api/todos?search=关键词&filter=active
```

| 参数 | 类型 | 说明 |
|------|------|------|
| `search` | string | 可选，关键词模糊匹配（LIKE %keyword%） |
| `filter` | enum | 可选，`all`（默认）/ `active` / `completed` |

### 4.3 错误响应格式

```json
{
    "error": {
        "code": "VALIDATION_ERROR",
        "message": "Text cannot be empty"
    }
}
```

| HTTP 状态码 | 场景 |
|------------|------|
| 400 | 参数校验失败（空文本、超长等） |
| 404 | Todo 不存在 |
| 500 | 服务器内部错误 |

### 4.4 参数校验规则

| 字段 | 规则 |
|------|------|
| `text` | 非空，trim 后长度 1-200 |
| `completed` | 布尔值 |
| `id` | 合法 UUID 格式 |

---

## 5. 前端组件设计

### 5.1 组件树

```
<App>
├── <Header>
│   └── <SearchInput>
├── <TodoInput>
├── <TodoList>
│   └── <TodoItem> ×N
│       ├── checkbox
│       ├── text / <EditInput>
│       └── <DeleteButton> (hover)
└── <Footer>
    ├── <TodoCount>
    └── <FilterButtons>
```

### 5.2 组件职责

| 组件 | 职责 | Props |
|------|------|-------|
| `App` | 顶层容器，持有 useReducer 状态 | — |
| `Header` | 展示标题，包含搜索框 | `searchQuery, onSearchChange` |
| `SearchInput` | 搜索输入框 | `value, onChange` |
| `TodoInput` | 新待办输入框，autofocus | `onSubmit` |
| `TodoList` | 渲染待办列表 | `todos, onToggle, onDelete, onEdit` |
| `TodoItem` | 单条待办，含交互操作 | `todo, onToggle, onDelete, onEdit` |
| `Footer` | 底部固定栏 | `activeCount, filter, onFilterChange` |
| `FilterButtons` | 三个筛选按钮 | `current, onChange` |

### 5.3 状态管理（useReducer）

```typescript
type Action =
    | { type: 'SET_TODOS'; payload: Todo[] }
    | { type: 'ADD_TODO'; payload: Todo }
    | { type: 'TOGGLE_TODO'; payload: string }    // id
    | { type: 'DELETE_TODO'; payload: string }     // id
    | { type: 'EDIT_TODO'; payload: { id: string; text: string } };

interface AppState {
    todos: Todo[];
    filter: 'all' | 'active' | 'completed';
    searchQuery: string;
}
```

---

## 6. 项目结构

```
f:/VibeVibe/
├── docs/
│   ├── todo-app-prd.md          # PRD v3.3
│   └── todo-app-design.md       # 本文档
├── client/                      # 前端（Vite + React）
│   ├── src/
│   │   ├── components/
│   │   │   ├── App.jsx
│   │   │   ├── App.module.css
│   │   │   ├── Header.jsx
│   │   │   ├── SearchInput.jsx
│   │   │   ├── TodoInput.jsx
│   │   │   ├── TodoList.jsx
│   │   │   ├── TodoItem.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── FilterButtons.jsx
│   │   ├── hooks/
│   │   │   └── useTodos.js      # useReducer + API 调用封装
│   │   ├── services/
│   │   │   └── api.js           # fetch 封装 + 错误处理
│   │   ├── utils/
│   │   │   └── constants.js     # 筛选枚举、字符限制等
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── server/                      # 后端（Express + SQLite）
│   ├── src/
│   │   ├── index.js             # Express 启动入口
│   │   ├── routes/
│   │   │   └── todos.js         # /api/todos 路由
│   │   ├── controllers/
│   │   │   └── todoController.js
│   │   ├── db/
│   │   │   ├── init.js          # 建表脚本
│   │   │   └── todos.db         # SQLite 数据文件（gitignore）
│   │   └── middleware/
│   │       └── errorHandler.js  # 统一错误处理
│   └── package.json
└── package.json                 # workspace root（可选）
```

---

## 7. 错误处理策略

| 层 | 策略 |
|----|------|
| **前端 API Client** | 统一 try-catch，非 2xx 响应抛出自定义 Error |
| **前端 UI** | catch 后显示 Toast（5s 自动消失），乐观更新失败时回滚 |
| **后端路由** | 参数校验失败返回 400 |
| **后端控制器** | 业务异常返回对应状态码 |
| **后端全局** | errorHandler 中间件兜底，返回 500 |

### 乐观更新流程（以标记完成为例）

```
1. 用户点击 checkbox
2. 前端立即更新 UI（视觉变化）
3. 发送 PATCH 请求到后端
4. 成功 → 无操作
5. 失败 → 回滚 UI + Toast 提示
```

---

## 8. 开发计划与 PRD 需求映射

| 开发顺序 | PRD 需求 | 涉及文件 | 预估时间 |
|---------|---------|---------|---------|
| 1 | 项目初始化 | 全部脚手架 | 0.5d |
| 2 | R001 快速新增 | TodoInput, api, todoController, db | 0.5d |
| 3 | R002 标记完成 | TodoItem, api, todoController | 0.5d |
| 4 | R003 删除 | TodoItem, api, todoController | 0.5d |
| 5 | R006 编辑 | TodoItem (EditInput), api, todoController | 1d |
| 6 | R004 搜索 | SearchInput, api, todoController | 0.5d |
| 7 | R005 筛选 | FilterButtons, Footer, useTodos | 0.5d |
| 8 | 样式打磨 + 边缘 Case | 全组件 CSS | 1d |
| 9 | 测试验证 | 手动测试 + 修 Bug | 1d |
| **合计** | | | **~6d** |

---

## 9. 非功能需求实现方案

| PRD 需求 | 技术实现 |
|---------|---------|
| FCP < 1.5s | Vite 生产构建，gzip 压缩 |
| 操作响应 < 200ms | 乐观更新 + 本地状态即时变化 |
| 搜索防抖 | 100ms debounce（setTimeout） |
| 输入防抖 | 300ms debounce 防重复提交 |
| 键盘操作 | Enter/Esc/Tab 事件监听 |
| 数据持久化 | SQLite 文件级存储 |
| 浏览器兼容 | ES2020 target，无需 polyfill |
