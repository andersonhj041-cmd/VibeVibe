// 从 Vite 核心库中引入配置定义函数，这能在你写配置时提供友好的代码提示
import { defineConfig } from 'vite'
// 引入 Vite 官方提供的 React 支持插件
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// 默认导出你的 Vite 整体配置，当执行 npm run dev 或 build 时 Vite 会读取它
export default defineConfig({
  // 把 React 插件挂载进 Vite 的构建流中，让它认识 JSX 语法并支持组件级热更新 (HMR)
  plugins: [react()],
})
