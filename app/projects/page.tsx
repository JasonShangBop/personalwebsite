import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import features from "../features.json";
import { ArrowUpRight } from "lucide-react";
import { projects } from "./project-data";
import { SectionTitle } from "../section-title";

export const metadata = features.projectsEnabled ? { title: "精选项目" } : {};

export default function Projects() {
  if (!features.projectsEnabled) notFound();
  return (
    <main className="wrap routePage">
      <SectionTitle en="Projects">精选项目</SectionTitle>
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
              <h2>
                {p.shortTitle}
                <ArrowUpRight />
              </h2>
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
    </main>
  );
}
