import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import features from "../../features.json";
import { getProjectBySlug, projects } from "../project-data";
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}
import { ArrowLeft, ArrowRight } from "lucide-react";
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  if (!features.projectsEnabled) return {};
  const p = getProjectBySlug((await params).slug);
  return { title: p?.title, description: p?.cardSummary };
}
export default async function Project({ params }: Props) {
  if (!features.projectsEnabled) notFound();
  const project = getProjectBySlug((await params).slug);
  if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <main className="wrap article">
      <div>
        <Link className="back" href="/projects/">
          <ArrowLeft size={16} />
          精选项目
        </Link>
        <article>
          <p className="kicker">{project.category}</p>
          <h1>{project.title}</h1>
          <p>{project.summary}</p>
          {project.links?.map(({ href, label }) => (
            <a
              className="sourceLink"
              href={href}
              key={href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {label} ↗
            </a>
          ))}
          <div className="facts">
            <div>
              项目周期<strong>{project.period}</strong>
            </div>
            <div>
              我的角色<strong>{project.role}</strong>
            </div>
          </div>
          <Image
            priority
            className="banner"
            src={"/" + project.cover + ".webp"}
            alt=""
            width={1200}
            height={600}
          />
          <ol className="flow">
            {project.flow.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
          {project.sections.map((s, i) => (
            <section key={s.title}>
              <h2>
                <small>0{i + 1}</small>
                {s.title}
              </h2>
              {s.type === "text" ? (
                s.body.map((t) => <p key={t}>{t}</p>)
              ) : (
                <>
                  <p>{s.intro}</p>
                  <ul>
                    {s.items.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </>
              )}
            </section>
          ))}
        </article>
        <Link className="next" href={"/projects/" + next.slug + "/"}>
          下一个项目 <strong>{next.shortTitle}</strong>
          <ArrowRight />
        </Link>
      </div>
      <aside>
        <strong>精选项目</strong>
        {projects.map(({ slug, shortTitle }) => (
          <Link
            key={slug}
            href={"/projects/" + slug + "/"}
            aria-current={slug === project.slug ? "page" : undefined}
          >
            {shortTitle}
          </Link>
        ))}
      </aside>
    </main>
  );
}
