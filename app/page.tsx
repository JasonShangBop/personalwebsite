import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Album, Portrait } from "./ui";

function Hero() {
  return (
    <section className="hero bg-blueprint">
      <div className="fileLine">
        <span>
          PERSONNEL FILE　<b>个人档案</b>
        </span>
        <span>NO. JS–001　/　2026</span>
      </div>
      <div className="backType" aria-hidden="true">
        <span>FULL STACK</span>
        <span>ENGINEER</span>
      </div>
      <div className="identity">
        <Portrait />
        <h1>
          JASON SHANG <span>尚家璇</span>
        </h1>
        <p>全栈开发工程师　/　AI 应用</p>
        <Album />
      </div>
      <Link className="current" href="/work/">
        <span>
          <i className="signal" /> NOW BUILDING
        </span>
        <strong>
          CSDN · AtomGit <ArrowUpRight size={16} />
        </strong>
        鸿蒙三方库索引平台
      </Link>
    </section>
  );
}

export default function Home() {
  return (
    <main className="home">
      <Hero />
      <div className="hazard" aria-hidden="true" />
    </main>
  );
}
