// 引入 ESLint 基础配置定义函数和全局忽略配置函数
import { defineConfig, globalIgnores } from "eslint/config";
// 引入 Next.js 官方提供的核心 Web Vitals (网页性能指标) 校验规则
import nextVitals from "eslint-config-next/core-web-vitals";
// 引入 Next.js 提供的 TypeScript 语法规范校验规则
import nextTs from "eslint-config-next/typescript";

// 使用 defineConfig 合成最终的 ESLint 配置数组，它就像一个“代码警察”，管着代码长什么样
const eslintConfig = defineConfig([
  ...nextVitals, // 展开 Web Vitals 规则，防你写出性能不好的 React 代码
  ...nextTs,     // 展开 TypeScript 规则，帮你检查类型隐患
  // 重写 eslint-config-next 默认的全局忽略项，告诉“警察”哪些区域不用巡逻查水表
  globalIgnores([
    // 默认忽略的编译产物或自动生成文件：
    ".next/**",   // 忽略 Next.js 自动生成的构建目录 (里边代码都是打包机生成的，不查)
    "out/**",     // 忽略静态导出目录
    "build/**",   // 忽略其他可能产出的构建目录
    "next-env.d.ts", // 忽略自动生成的类型声明文件
  ]),
]);

// 默认导出这份配置文件供代码检查命令或 VSCode 插件生效
export default eslintConfig;
