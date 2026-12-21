import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, GraduationCap, Github } from "lucide-react";
import { projects } from "./projects/project-data";
import {
  age,
  awards,
  campus,
  education,
  experience,
  intro,
  paper,
  patent,
  personal,
  skills,
} from "./profile";
import { Album, Contact, Keyboard, Portrait } from "./ui";

function Title({
  index,
  en,
  children,
}: {
  index: string;
  en: string;
  children: React.ReactNode;
}) {
  return (
    <h2 className="sectionTitle">
      <span className="file-label">
        {index} {"//"} {children}
      </span>
      <span lang="en">{en}</span>
    </h2>
  );
}

function Hero() {
  return (
    <section className="hero bg-blueprint" id="home">
      <div className="fileLine">
        <span>
          PERSONNEL FILE　<b>个人档案</b>
        </span>
        <span>NO. JS–001　/　2026</span>
      </div>
      <div className="backType" aria-hidden="true">
        <span>FRONTEND</span>
        <strong>ENGINEER</strong>
      </div>
      <div className="identity">
        <Portrait />
        <h1>
          JASON SHANG <span>尚家璇</span>
        </h1>
        <p>前端开发工程师　/　AI 应用</p>
        <div className="actions">
          <a className="btn primary chamfer" href="#projects">
            查看项目 <ArrowDown size={16} />
          </a>
          <a
            className="btn"
            href="https://github.com/JasonShangBop"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github size={16} /> GitHub <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
      <a className="current" href="#experience">
        <span>
          <i className="signal" /> NOW BUILDING
        </span>
        <strong>
          CSDN · AtomGit <ArrowUpRight size={16} />
        </strong>
        鸿蒙三方库索引平台
      </a>
      <div className="degree">
        大连大学　/　计算机科学与技术
        <br />
        CLASS OF 2026
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main>
      <Hero />
      <div className="hazard" />
      <div className="intro">
        <div aria-hidden="true" className="marquee-row">
          {[0, 1].map((copy) => (
            <span key={copy}>
              {skills.map(([name]) => (
                <b key={name}>{name}</b>
              ))}
            </span>
          ))}
        </div>
        <p className="wrap">{intro}</p>
      </div>
      <section id="projects" className="wrap section">
        <Title index="02" en="Projects">
          精选项目
        </Title>
        <div className="works">
          {projects.map((p, i) => (
            <Link
              className="project chamfer-lg"
              key={p.slug}
              href={"/projects/" + p.slug + "/"}
            >
              <div className="cover">
                <Image
                  src={"/" + p.cover + ".webp"}
                  alt=""
                  width={1200}
                  height={600}
                />
              </div>
              <div className="info">
                <div className="meta">
                  <span>
                    PRJ–0{i + 1}　/　{p.category}
                  </span>
                  {p.period.slice(0, 4)}
                </div>
                <h3>
                  {p.shortTitle}
                  <ArrowUpRight />
                </h3>
                <p>{p.cardSummary}</p>
                <div className="tags">
                  {p.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section id="skills" className="wrap section">
        <Title index="03" en="Skills">
          技术栈
        </Title>
        <Keyboard />
      </section>
      <section id="experience" className="wrap section">
        <Title index="04" en="Timeline">
          工作与实习经历
        </Title>
        <div className="timeline">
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
                    <p key={topic}>
                      <b>{topic}</b> · {text}
                    </p>
                  ))}
                </details>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section id="about" className="wrap section">
        <Title index="05" en="About">
          关于我
        </Title>
        <div className="about">
          <div>
            <h3>尚家璇 · {age} 岁</h3>
            <p>{personal}</p>
            <p>{campus}</p>
            <Album />
          </div>
          <div>
            <h3>教育经历</h3>
            {education.map(([school, major, degree, dates]) => (
              <p className="edu" key={school}>
                <GraduationCap />
                {school} · {major} · {degree}
                <small>{dates}</small>
              </p>
            ))}
          </div>
          <div>
            <h3>论文与专利</h3>
            <p>
              已发表论文 · <span lang="en">{paper}</span>
            </p>
            <p>发明专利申请 · {patent}（实质审查阶段）</p>
          </div>
          <div className="achievements">
            <h3>荣誉奖项</h3>
            <ul>
              {awards.map(([year, title]) => (
                <li key={year + title}>
                  <small>{year}</small>
                  {title}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section id="contact" className="wrap section outreach">
        <Title index="06" en="Contact">
          联系方式
        </Title>
        <Contact />
      </section>
    </main>
  );
}
