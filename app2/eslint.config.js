// 引入 ESLint 官方默认推荐的一批 JavaScript 基础规则
import js from '@eslint/js'
// 引入全局变量配置，帮你识别浏览器自带的全局对象（比如 window, document, 从而不会报错说没定义）
import globals from 'globals'
// 引入 React 官方提供的 Hooks 语法检查插件（确保你的 useEffect、useState 等用法符合规范）
import reactHooks from 'eslint-plugin-react-hooks'
// 引入配合 Vite 使用的 React 热更新相关体验检查插件
import reactRefresh from 'eslint-plugin-react-refresh'
// 引入 ESLint 新版 Flat Config 格式专用的配置定义函数
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  // 告诉 ESLint 忽略检查 `dist` 文件夹，因为这是我们打包出来的最终产物
  globalIgnores(['dist']),
  {
    // 这个规则块只针对下面这些扩展名的文件生效
    files: ['**/*.{js,jsx}'],
    // 把前面引入的各种推荐规则合集加载进来
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    // 配置我们写的是什么语言、用什么环境跑代码
    languageOptions: {
      // 支持的 ECMAScript 语法版本，2020 算比较新的标准了
      ecmaVersion: 2020,
      // 告诉 Eslint 代码是在浏览器环境下运行的，不要报 window is not defined
      globals: globals.browser,
      // 解析器的高级配置
      parserOptions: {
        ecmaVersion: 'latest', // 让它认识最新的 JS 语法
        ecmaFeatures: { jsx: true }, // 特别声明：允许解析 React 的 JSX 语法(尖括号写HTML那种)
        sourceType: 'module',  // 使用了 ES Module (也就是 import/export 写法)
      },
    },
    // 自定义具体的检查规则（Rule）
    rules: {
      // 这里自定义了一条规则：如果有定义的变量没被使用，会报红（error）；但如果这个变量是全大写字母开头，就忽略报错（比如一些枚举或常量）
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],
    },
  },
])
