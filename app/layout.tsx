import type { Metadata } from "next";
import "@fontsource-variable/inter/index.css";
import "./globals.css";
import { Header, Contact } from "./ui";
import { Github } from "lucide-react";
export const metadata: Metadata = {
  title: {
    default: "尚家璇 Jason Shang · 全栈开发与 AI 应用",
    template: "%s · 尚家璇 Jason Shang",
  },
  description:
    "尚家璇的个人作品集，收录 AtomGit 鸿蒙三方库索引平台、RCESBot、采购与物流系统、山火识别及野火仿真等工作和研究经历。",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.getItem('theme')==='light')document.documentElement.dataset.theme='light'}catch{}",
          }}
        />
      </head>
      <body>
        <Header />
        {children}
        <div className="hazard" aria-hidden="true" />
        <footer className="wrap">
          <span>© 2026 JASON SHANG</span>
          <div className="footerActions">
            <a
              className="footerIcon"
              aria-label="GitHub"
              title="GitHub"
              href="https://github.com/JasonShangBop"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={21} />
            </a>
            <Contact />
          </div>
        </footer>
      </body>
    </html>
  );
}
