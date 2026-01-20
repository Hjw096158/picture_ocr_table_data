# 技术栈选择
- 前端框架：React 18
- 构建工具：Vite
- 样式库：Tailwind CSS
- UI组件：Ant Design
- 存储方案：localStorage（用于保存用户数据）
- OCR服务：百度AI开放平台OCR接口

# 项目结构
```
├── public/
├── src/
│   ├── components/
│   │   ├── ImageUploader.jsx       # 图片上传组件
│   │   ├── OCRResult.jsx           # OCR识别结果展示组件
│   │   ├── DataEditor.jsx          # 数据编辑组件
│   │   └── DataManager.jsx         # 数据管理组件
│   ├── pages/
│   │   ├── UploadPage.jsx          # 上传识别页面
│   │   └── ManagePage.jsx          # 数据管理页面
│   ├── services/
│   │   └── baiduOCR.js             # 百度OCR API调用
│   ├── utils/
│   │   ├── dataFormatter.js        # 数据格式化工具
│   │   └── storage.js              # 本地存储工具
│   ├── App.jsx                     # 应用主组件
│   ├── main.jsx                    # 应用入口
│   └── index.css                   # 全局样式
├── package.json
└── vite.config.js
```

# 核心功能实现

## 1. 图片上传与信息选择
- 实现图片拖放上传功能
- 提供省份选择下拉框（包含全国34个省级行政区）
- 提供年月选择器
- 表单验证确保所有字段填写完整

## 2. 百度OCR接口集成
- 调用百度AI开放平台的通用表格识别接口
- 处理OCR返回的结构化数据
- 错误处理与加载状态展示

## 3. 数据格式化与编辑
- 将OCR识别结果转换为规范化表格数据
- 提供可编辑的表格组件
- 支持单元格数据修改
- 数据验证与格式化

## 4. 数据管理功能
- 本地存储已保存的数据
- 实现数据列表展示
- 支持数据查询与筛选（按省份、年月）
- 支持查看详情与删除功能

# 关键技术点

## API密钥安全
- 由于GitHub Pages是静态网站，API密钥不能直接暴露在前端代码中
- 建议使用后端代理服务，如Vercel Edge Functions或Cloudflare Workers
- 或者引导用户自行配置API密钥（在前端输入，不存储）

## 数据存储
- 使用localStorage存储用户数据，每个条目包含：
  - 图片信息（名称、大小、预览URL）
  - 省份和年月信息
  - 原始OCR数据
  - 最终确认的表格数据
  - 创建时间

## 响应式设计
- 适配不同屏幕尺寸
- 优化移动端体验

# 部署方案
- 使用Vite构建静态文件
- 配置GitHub Pages部署：
  - 在package.json中添加部署脚本
  - 配置vite.config.js的base路径
  - 推送代码到GitHub仓库，启用GitHub Pages

# 开发步骤
1. 初始化Vite + React项目
2. 安装所需依赖
3. 配置Tailwind CSS和Ant Design
4. 实现各个功能组件
5. 集成百度OCR API
6. 实现数据存储与管理
7. 测试与优化
8. 配置GitHub Pages部署

# 预期效果
- 用户可以上传图片，选择省份和年月
- 系统自动调用百度OCR识别表格数据
- 用户可以在表格中编辑识别结果
- 保存后的数据可以在管理页面查看和管理
- 整个应用可以挂载到GitHub Pages上访问