# 绿茵旧衣物回收网站

一个基于 React 的旧衣物回收平台，使用 json-server 模拟后端 API 服务。

## 项目简介

本项目是一个完整的旧衣物回收网站，包含以下四个核心功能模块：

1. **首页** - 回收箱地图网格展示
2. **预约回收** - 用户提交上门回收预约表单
3. **个人中心** - 查询历史预约记录
4. **管理员后台** - 管理预约订单和回收箱

## 技术栈

- **前端框架**: React 18
- **构建工具**: Vite
- **路由**: React Router v6
- **HTTP 请求**: Axios
- **模拟后端**: json-server
- **UI 风格**: 绿色环保主题，内联样式

## 项目结构

```
lvyinjiuyiwuwangzhan/
├── src/
│   ├── components/          # 公共组件
│   │   ├── ProgressBar.jsx   # 进度条组件
│   │   ├── BoxCard.jsx       # 回收箱卡片组件
│   │   ├── Navbar.jsx        # 导航栏组件
│   │   └── OrderCard.jsx     # 订单卡片组件
│   ├── pages/               # 页面组件
│   │   ├── HomePage.jsx      # 首页
│   │   ├── OrderPage.jsx     # 预约表单页
│   │   ├── ProfilePage.jsx   # 个人中心页
│   │   ├── AdminLoginPage.jsx    # 管理员登录页
│   │   └── AdminDashboardPage.jsx # 管理员后台页
│   ├── services/            # API 服务层
│   │   └── api.js            # Axios 请求封装
│   ├── App.jsx               # 应用主组件（路由配置）
│   └── main.jsx              # 应用入口
├── db.json                   # json-server 模拟数据
├── vite.config.js            # Vite 配置
├── package.json              # 项目依赖
└── index.html                # HTML 入口
```

## 数据结构说明

### db.json 数据结构

#### boxes 集合（回收箱）
```json
{
  "id": 1,
  "address": "北京市朝阳区建国路88号SOHO现代城A座楼下",
  "fillPercentage": 65
}
```

#### orders 集合（预约订单）
```json
{
  "id": 1,
  "orderNo": "LV20260424100001",
  "userId": "user123",
  "weight": 12.5,
  "bags": 3,
  "pickupTime": "2026-04-26 14:00",
  "status": "待取件"
}
```

## 安装与运行

### 环境要求

- Node.js >= 16.0.0
- npm 或 yarn

### 安装依赖

```bash
npm install
```

### 运行项目

项目需要同时启动前端开发服务器和 json-server 后端服务。

**方式一：一键启动（推荐）**
```bash
npm start
```

**方式二：分别启动**
```bash
# 启动 json-server (端口 3001)
npm run server

# 新开终端，启动前端开发服务器 (端口 3000)
npm run dev
```

### 访问地址

- 前端应用: http://localhost:3000
- json-server API: http://localhost:3001

## 功能说明

### 1. 首页（回收箱地图网格展示）
- 以网格卡片形式展示所有回收箱
- 每个卡片显示箱体地址、满溢百分比进度条
- 顶部统计数据：总数、已满箱体、容量充足
- 支持重新加载数据

### 2. 预约回收
- 表单收集：用户ID、衣物重量（公斤）、衣物袋数、期望上门时间
- 提交后自动生成唯一预约单号（格式：LV + 日期 + 随机数）
- 成功后显示预约单号供用户保存
- 表单验证确保数据有效性

### 3. 个人中心
- 通过用户ID查询历史预约记录
- 支持按状态筛选：全部、待取件、已取件、已完成
- 每条记录显示：预约单号、衣物重量、袋数、上门时间、状态
- 示例用户ID: `user123`、`user456`

### 4. 管理员后台
#### 登录
- 固定账号：`admin`
- 固定密码：`admin123`

#### 订单管理
- 查看所有用户的预约订单
- 可修改订单状态：待取件 → 已取件 → 已完成
- 实时保存到后端

#### 回收箱管理
- 查看所有回收箱列表
- 可手动调整每个回收箱的满溢百分比（0-100）
- 实时预览进度条变化
- 保存后同步更新到后端

## API 接口说明

### 回收箱接口 (boxes)
- `GET /api/boxes` - 获取所有回收箱
- `GET /api/boxes/:id` - 获取单个回收箱
- `PATCH /api/boxes/:id` - 更新回收箱信息

### 订单接口 (orders)
- `GET /api/orders` - 获取所有订单
- `GET /api/orders?userId=xxx` - 按用户ID查询订单
- `POST /api/orders` - 创建新订单
- `PATCH /api/orders/:id` - 更新订单信息

## 状态说明

### 订单状态
- **待取件**：用户已提交预约，等待工作人员上门
- **已取件**：工作人员已取件，正在处理中
- **已完成**：回收处理完成

### 回收箱状态
- **充足**：满溢度 < 50%（绿色）
- **容量过半**：满溢度 50% - 79%（橙色）
- **已满**：满溢度 >= 80%（红色）

## 构建部署

### 构建生产版本
```bash
npm run build
```

构建产物将输出到 `dist` 目录。

### 预览生产版本
```bash
npm run preview
```

## 注意事项

1. 本项目使用 json-server 作为模拟后端，数据存储在 `db.json` 文件中
2. 预约单号在前端生成，格式为 `LV + YYYYMMDD + 4位随机数`
3. 管理员账号为固定测试账号，实际项目中应使用安全的认证机制
4. 所有样式使用内联样式，未引入额外 CSS 框架

## 开发说明

- 前端端口：3000
- json-server 端口：3001
- 前端已配置代理，`/api` 前缀会自动转发到 json-server
- 修改代码后会自动热更新
