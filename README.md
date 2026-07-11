# 🤖 AI 梗图生成器

一个基于 React + Vite 的纯前端 AI 梗图生成器，调用 DeepSeek API 根据你的脑洞主题自动生成梗图。

## ✨ 功能

- 🧠 输入任意脑洞主题，AI 自动匹配梗图模板
- 🎨 Canvas 实时合成梗图，支持下载和复制
- 🌙 深色模式 + 毛玻璃 UI 设计
- 🔄 一键"再生成一次"
- 🎭 10 种经典梗图模板
- 📱 响应式设计，移动端友好

## 🚀 快速开始

### 1. 安装 Node.js

本项目需要 Node.js 18+，请先安装：

- [下载 Node.js](https://nodejs.org/)（推荐 LTS 版本）

### 2. 安装依赖

```bash
cd ai-meme-generator
npm install
```

### 3. 配置 API Key

在项目根目录创建 `.env` 文件：

```bash
cp .env.example .env
```

然后编辑 `.env`，填入你的 DeepSeek API Key：

```
VITE_DEEPSEEK_API_KEY=你的API密钥
```

> 💡 获取 API Key：[DeepSeek Platform](https://platform.deepseek.com/)

### 4. 启动开发服务器

```bash
npm run dev
```

浏览器打开 http://localhost:5173 即可使用。

### 5. 构建生产版本

```bash
npm run build
npm run preview
```

## 📂 项目结构

```
ai-meme-generator/
├── index.html              # 入口 HTML
├── package.json            # 依赖配置
├── vite.config.js          # Vite 配置
├── .env.example            # 环境变量示例
├── README.md               # 本文件
└── src/
    ├── main.jsx            # 应用入口
    ├── App.jsx             # 主组件
    ├── styles.css          # 全局样式（深色毛玻璃）
    ├── data/
    │   └── templates.js    # 梗图模板配置
    └── services/
        ├── deepseek.js     # DeepSeek API 调用
        └── memeRenderer.js # Canvas 梗图渲染
```

## 🧩 梗图模板

| 模板 | 表情 | 适用场景 |
|------|------|---------|
| 金毛叹气 | 🐕 | 对生活无奈 |
| 黑人问号 | ❓ | 满脸困惑 |
| 熊猫头 | 🐼 | 无语/尴尬 |
| 猫猫震惊 | 😱 | 震惊不已 |
| 狗头疑惑 | 🤔 | 搞不懂 |
| 黄豆流汗 | 😅 | 尴尬无语 |
| 捂脸笑哭 | 🤣 | 又好笑又无奈 |
| 裂开 | 💔 | 心态崩了 |
| 狗看了都摇头 | 🐶 | 离谱无语 |
| 熊猫头流泪 | 😭 | 悲伤破防 |

## 🔧 技术栈

- **React 18** - UI 框架
- **Vite 5** - 构建工具
- **Canvas** - 梗图合成渲染
- **DeepSeek API** - AI 内容生成
- **CSS Glassmorphism** - 毛玻璃效果

## 📝 自定义

### 添加新模板

编辑 [`src/data/templates.js`](src/data/templates.js)，在 `memeTemplates` 数组中添加新模板：

```js
{
  id: 'my-template',
  name: '我的模板',
  bgColor: '#ff0000',
  bgColorEnd: '#cc0000',
  emoji: '🔥',
  desc: '模板描述',
}
```

### 修改提示词

编辑 [`src/services/deepseek.js`](src/services/deepseek.js) 中的 `systemPrompt` 变量，自定义 AI 生成规则。

## 📄 License

MIT
