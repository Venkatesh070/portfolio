import { BrandLogo, type BrandName } from "@/components/ui/BrandLogo";

const platforms: { name: BrandName; label: string; role: string }[] = [
  { name: "react", label: "React", role: "Frontend" },
  { name: "next", label: "Next.js", role: "Web" },
  { name: "flutter", label: "Flutter", role: "Mobile" },
  { name: "react", label: "React Native", role: "Mobile" },
  { name: "node", label: "Node.js", role: "Backend" },
  { name: "aws", label: "AWS", role: "Cloud" },
  { name: "typescript", label: "TypeScript", role: "Language" },
];

export function Intro() {
  return (
    <section className="dk-section" aria-label="Introduction">
      <div className="dk-geo" aria-hidden="true">
        <div className="dk-geo-grid">
          {Array.from({ length: 20 }, (_, index) => (
            <i key={index} />
          ))}
        </div>
      </div>
      <div className="dk-inner">
        <div className="dk-kicker">
          <i />
          Mobile engineering&nbsp; • &nbsp;Web development&nbsp; • &nbsp;Cloud
        </div>
        <h2 className="dk-reveal">
          I build mobile apps
          <br />
          and web products that scale.
          <span>From idea to launch.</span>
        </h2>
        <div className="dk-platforms dk-reveal">
          {platforms.map((platform) => (
            <div className="dk-platform" key={platform.label}>
              <BrandLogo name={platform.name} />
              {platform.label} <small>{platform.role}</small> <em>●</em>
            </div>
          ))}
        </div>
        <div className="dk-info">
          <article className="dk-card dk-reveal">
            <div className="dk-icon" aria-hidden="true">
              {"</>"}
            </div>
            <div>
              <h3>What I do</h3>
              <p>
                I build cross-platform mobile apps and modern web applications using React Native, Flutter, React and
                Next.js, backed by reliable APIs and cloud infrastructure.
              </p>
            </div>
          </article>
          <article className="dk-card dk-reveal">
            <div className="dk-icon" aria-hidden="true">
              ♧
            </div>
            <div>
              <h3>Who it&apos;s for</h3>
              <p>
                Startups, product teams, agencies and businesses looking for an experienced engineer to build, improve
                or scale their mobile and web products.
              </p>
            </div>
          </article>
          <article className="dk-card dk-reveal">
            <div className="dk-icon" aria-hidden="true">
              ↗
            </div>
            <div>
              <h3>What you get</h3>
              <p>
                Clean TypeScript code, scalable application architecture, API integrations and deployment support — with
                clear communication from development through launch. <a href="#about">About me →</a>
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
