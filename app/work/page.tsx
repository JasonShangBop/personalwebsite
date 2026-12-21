import Image from "next/image";
import { experience } from "../profile";
import { SectionTitle } from "../section-title";

export const metadata = { title: "工作与实习经历" };

export default function Work() {
  return (
    <main className="wrap routePage">
      <SectionTitle en="Work">工作与实习经历</SectionTitle>
      <div className="timeline">
        {experience.map((e) => (
          <article className="job" key={e.name}>
            <span>{e.date}</span>
            <div>
              <h2>
                <span className="companyLogo">
                  <Image
                    src={`/companies/${e.logo}`}
                    alt=""
                    width={32}
                    height={32}
                  />
                </span>
                <span>{e.name}</span>
              </h2>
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
    </main>
  );
}
