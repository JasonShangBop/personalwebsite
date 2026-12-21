import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  BriefcaseBusiness,
  MoveDown,
  GraduationCap,
} from "lucide-react";
import { projects } from "./projects/project-data";
import {
  age, awards, campus, education, experience, intro, paper, patent, personal,
} from "./profile";
import { Album, Keyboard, Portrait } from "./ui";

function Title({ en, children }: { en: string; children: React.ReactNode }) {
  return (
    <div className="sectionTitle">
      <h2>{children}</h2>
      <span>{en}</span>
    </div>
  );
}
export default function Home() {
  return (
    <main>
      <section className="hero" id="home">
        <div className="wrap intro">
          <div className="bio">
            <div className="location">
              <BriefcaseBusiness size={16} />
              CSDN · AtomGit
            </div>
            <h1 lang="en">
              Hi, I’m <em>Jason</em><span>.</span>
            </h1>
            <h2>
              尚家璇 <i /> 前端开发工程师
            </h2>
            <p>{intro}</p>
            <div className="actions">
              <a className="btn primary" href="#projects">
                查看项目 <ArrowDown size={18} />
              </a>
              <a
                className="btn"
                download="尚家璇-个人简历.pdf"
                href="/resume.pdf"
              >
                <Download size={17} /> 下载简历
              </a>
            </div>
          </div>
          <Portrait />
        </div>
        <a className="scroll" href="#projects">
          <MoveDown size={21} strokeWidth={1.5} />
          向下浏览
        </a>
      </section>
      <section id="projects" className="wrap section">
        <Title en="Selected Work">精选项目</Title>
        <div className="works">
          {projects.map((p) => (
            <Link
              className="project"
              key={p.slug}
              href={"/projects/" + p.slug + "/"}
            >
              <div className="info">
                <div className="meta">
                  {p.category} <span>{p.period.slice(0, 4)}</span>
                </div>
                <h3>
                  {p.shortTitle} <ArrowUpRight />
                </h3>
                <p>{p.cardSummary}</p>
                <div className="tags">
                  {p.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
              <div className="cover">
                <Image
                  src={"/" + p.cover + ".webp"}
                  alt=""
                  width={1200}
                  height={600}
                />
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section id="experience" className="wrap section">
        <Title en="Experience">工作与实习经历</Title>
        {experience.map((e) => (
          <article className="job" key={e.name}>
            <span>{e.date}</span>
            <div>
              <h3>{e.name}</h3>
              <strong>{e.project}</strong>
              <p>{e.text}</p>
              <details>
                <summary>工作细节</summary>
                {e.details.map(([topic, text]) => (
                  <p key={topic}><b>{topic}</b> · {text}</p>
                ))}
              </details>
            </div>
          </article>
        ))}
      </section>
      <section id="about" className="wrap section">
        <Title en="About Me">关于我</Title>
        <div className="about">
          <div>
            <h3>尚家璇 · {age} 岁</h3>
            <p>{personal}</p>
            <div className="hobby">
              <p>{campus}</p>
              <Album />
            </div>
            {education.map(([school, major, degree, dates]) => (
              <p className="edu" key={school}>
                <GraduationCap />
                <span>{school} · {major} · {degree}<small>{dates}</small></span>
              </p>
            ))}
          </div>
          <Keyboard />
        </div>
        <div className="achievements">
          <div>
            <h3>论文与专利</h3>
            <p>已发表论文 · <span lang="en">{paper}</span></p>
            <p>发明专利申请 · {patent}（实质审查阶段）</p>
          </div>
          <div>
            <h3>荣誉奖项</h3>
            <ul>
              {awards.map(([year, title]) => (
                <li key={year + title}><small>{year}</small>{title}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
