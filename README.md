# 图片表格识别应用

一个基于React + Vite的Web应用，可以通过百度OCR API识别图片中的表格数据，并提供数据编辑和管理功能。支持挂载到GitHub Pages上使用。

## 功能特性

1. **图片上传** - 支持拖放上传和点击上传图片
2. **OCR识别** - 调用百度AI开放平台的表格识别API
3. **数据编辑** - 可在线编辑识别出的表格数据
4. **数据管理** - 保存、查看、筛选和删除已识别的数据
5. **本地存储** - 使用localStorage存储数据，无需后端服务

## 技术栈

- **前端框架**: React 18
- **构建工具**: Vite
- **UI组件库**: Ant Design
- **样式**: Tailwind CSS
- **路由**: React Router DOM
- **OCR服务**: 百度AI开放平台OCR API

## 快速开始

### 本地开发

1. 安装依赖
   ```bash
   npm install
   ```

2. 启动开发服务器
   ```bash
   npm run dev
   ```

3. 在浏览器中打开 http://localhost:5173

### 构建生产版本

```bash
npm run build
```

构建产物将生成在 `dist` 目录中。

### 部署到GitHub Pages

1. 安装 `gh-pages` 包
   ```bash
   npm install gh-pages --save-dev
   ```

2. 修改 `vite.config.js` 中的 `base` 配置为你的GitHub Pages仓库名称
   ```javascript
   export default defineConfig({
     plugins: [react()],
     base: '/your-repo-name/'
   })
   ```

3. 运行部署命令
   ```bash
   npm run deploy
   ```

4. 在GitHub仓库的Settings > Pages中，设置部署源为 `gh-pages` 分支

## 使用说明

1. **上传图片**
   - 点击或拖拽图片到上传区域
   - 选择对应的省份和年月
   - 点击"开始识别"按钮

2. **编辑数据**
   - 识别完成后，表格数据将显示在页面上
   - 直接点击单元格即可编辑数据
   - 编辑完成后，点击"确认保存"按钮

3. **管理数据**
   - 点击顶部导航栏的"数据管理"
   - 可以按省份和年月筛选数据
   - 点击"查看"按钮查看详细信息
   - 点击"删除"按钮删除数据

## 百度OCR API配置

由于GitHub Pages是静态网站，直接暴露API密钥存在安全风险。建议采用以下方式之一：

1. **使用后端代理服务** - 如Vercel Edge Functions或Cloudflare Workers
2. **引导用户自行配置** - 在前端界面添加API密钥输入框，不存储密钥
3. **使用本地开发环境** - 在本地开发时使用真实API，部署时使用模拟数据

## 项目结构

```
├── public/             # 静态资源
├── src/
│   ├── components/     # 组件
│   ├── pages/          # 页面
│   ├── services/       # API服务
│   ├── utils/          # 工具函数
│   ├── App.jsx         # 应用主组件
│   ├── main.jsx        # 应用入口
│   └── index.css       # 全局样式
├── package.json        # 项目配置
├── vite.config.js      # Vite配置
└── tailwind.config.js  # Tailwind CSS配置
```

## 注意事项

- 本项目使用localStorage存储数据，数据仅保存在浏览器中，清除浏览器数据会导致数据丢失
- 百度OCR API有调用次数限制，超出限制需要付费
- 建议使用Chrome或Firefox浏览器以获得最佳体验

## 许可证

MIT License
