// 引入 Next.js 提供的 Image 组件，自带内置自动图片压缩优化和懒加载功能
import Image from "next/image";

// 导出默认组件 Home，这里就是你应用的首页（也就是根路径 `/` 访问时所渲染的内容）
export default function Home() {
  return (
    // 最外层的容器：使用 Flex 布局并且纵向撑满剩余空间，内容居中，配置了对应黑暗模式(dark:bg-black)和白色模式的背景
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      {/* 限制内容的主体区块最大宽度(max-w-3xl)，并且设置内外边距等适配响应式布局 */}
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        {/* Next.js 的图片组件渲染 /public 下的 next.svg logo，包含夜间模式下图片颜色反转滤镜(dark:invert)及开启初始优先加载(priority) */}
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        {/* 一个包装大标题与说明文字的 Flex 容器，控制了垂直间距 */}
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          {/* 大标题：提示用户去编辑 page.tsx 来获得开始体验 */}
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            To get started, edit the page.tsx file.
          </h1>
          {/* 段落级别的引导说明：指向各类学习模板和文档 */}
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Looking for a starting point or more instructions? Head over to{" "}
            {/* 链接指向 Vercel 的官方 Next.js 模板集合站 */}
            <a
              href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="font-medium text-zinc-950 dark:text-zinc-50"
            >
              Templates
            </a>{" "}
            or the{" "}
            {/* 链接指向官方学习教程页面 */}
            <a
              href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="font-medium text-zinc-950 dark:text-zinc-50"
            >
              Learning
            </a>{" "}
            center.
          </p>
        </div>
        {/* 底部按钮外层容器，在移动端垂直排列，电脑端会响应式转为水平排列(sm:flex-row) */}
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          {/* 第一个按钮：Deploy Now (一键部署)，背景黑白色反转(随模式变化) */}
          <a
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
            href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            {/* Vercel 的三角 Logo */}
            <Image
              className="dark:invert"
              src="/vercel.svg"
              alt="Vercel logomark"
              width={16}
              height={16}
            />
            Deploy Now
          </a>
          {/* 第二个按钮：Documentation (去翻文档)，是个浅色空心按钮样式带交互 Hover 状态 */}
          <a
            className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Documentation
          </a>
        </div>
      </main>
    </div>
  );
}
