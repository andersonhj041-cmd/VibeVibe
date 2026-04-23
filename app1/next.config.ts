// 引入 Next.js 内部的类型定义，让写配置时有代码自动补全提示
import type { NextConfig } from "next";

// 声明 nextConfig 变量，类型限定为 NextConfig
const nextConfig: NextConfig = {
  /* 
    你可以在这里填写各种具体配置项。
    比如：
    - 配置后端接口跨域代理 (rewrites)
    - 给 Next.js 的 Image 组件加图片域名白名单 (images)
    - 开启或关闭部分底层构建能力 (sassOptions 等)
  */
};

// 导出这套配置供 Next.js 框架在启动(pnpm dev)或打包构建(pnpm build)时读取
export default nextConfig;
