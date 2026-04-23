// PostCSS 是一个用 JavaScript 工具和插件转换 CSS 代码的底层引擎
const config = {
  // 配置所使用的插件
  plugins: {
    // 引入了支持 Tailwind CSS v4最新版的官方插件。
    // 在这里配置好之后，你在组件里写的 className="text-red-500" 这种类名，就会被扫描并真正编译成浏览器能看懂的 CSS代码
    "@tailwindcss/postcss": {},
  },
};

// 导出该配置供底层的打包工具链读取使用
export default config;
