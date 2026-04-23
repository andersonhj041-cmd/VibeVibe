// 从 React 核心库中引入严格模式组件 (它是个辅助器，用来检查你写的不规范代码)
import { StrictMode } from 'react'
// 引入 React 18 之后专用的客户端渲染入口函数，接管页面的主力
import { createRoot } from 'react-dom/client'
// 引入全局的基础样式表，这些样式会影响整个网页的底色或字体重置
import './index.css'
// 引入页面最顶层的主组件 App (由于这是一个单页应用，你的全部页面内容都装在这一个 App 盒子里)
import App from './App.jsx'

// createRoot 是 React 接管网页的第一步。
// document.getElementById('root') 找到了根目录 index.html 里我们留好的那个没有任何内容的空 div 标签(<div id="root"></div>)
createRoot(document.getElementById('root')).render(
  // StrictMode 会在"开发环境"下故意把组件底层的渲染逻辑执行两次，从而暴露出你埋藏的玄学 Bug（你上线后它就不会这样干了，不影响速度）
  <StrictMode>
    <App />
  </StrictMode>,
)
