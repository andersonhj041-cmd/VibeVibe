// 从 React 核心库里引入 useState 钩子（Hook），用来让组件“记住”一些随手势变化的数据（也就是状态）
import { useState } from 'react'
// 从同级目录的 assets 内以图片模块的形式引入 React Logo
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
// 引入专门给这个 App 组件编写的样式表
import './App.css'

// 声明并且定义 App 主组件函数
function App() {
  // 定义一个名为 count 的状态（变量），初始值是 0。
  // setCount 则是修改该状态的唯一配套武器，一旦你调用了它，网页对应的数字部分会自动刷新变化。
  const [count, setCount] = useState(0)

  // React 组件必须 return 并且只能 return 一坨组合好的 HTML(实质是JSX语法)
  return (
    // `<>...</>` 是幽灵节点(Fragment)简写，因为 React 要求所有返回必须有个单一的最外层无意义套壳
    <>
      <section id="center">
        {/* 放上面 import 进来的 Logo 图片，花括号{}里写的是 JS 变量 */}
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        {/* 一个按钮，点击事件(onClick)里调用了 setCount。
            箭头函数意思：拿到老的 count 并在其基础上加 1，然后触发页面重绘 */}
        <button
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      {/* 以下纯粹是布局用的点缀块和外部引导链接，不带什么玄机 */}
      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        {/* 社交链接块 */}
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

// 把当前声明好的 App 组件暴露出去，这样 main.jsx 才能 import 到它
export default App
