import type { Metadata } from "next";
import "@fontsource-variable/inter/index.css";
import "./globals.css";
import { Header, Contact } from "./ui";
import { ArrowUp } from "lucide-react";
export const metadata: Metadata = {
  title: {
    default: "尚家璇 Jason Shang · 前端开发与 AI 应用",
    template: "%s · 尚家璇 Jason Shang",
  },
  description:
    "尚家璇的个人作品集，收录 AtomGit 鸿蒙三方库索引平台、RCESBot、采购与物流系统、山火识别及野火仿真等工作和研究经历。",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.getItem('theme')==='light')document.documentElement.dataset.theme='light'}catch{}",
          }}
        />
      </head>
      <body id="top">
        <Header />
        {children}
        <footer className="wrap">
          <span>© 2026 JASON SHANG</span>
          <Contact />
          <a href="#top">
            回到顶部 <ArrowUp size={16} />
          </a>
        </footer>
      </body>
    </html>
  );
}
