import Image from "next/image";
import { BrandLogo, type BrandName } from "@/components/ui/BrandLogo";
import { TagConnectors } from "@/components/sections/TagConnectors";

const portrait = "/images/Stylised South Asian Man Portrait Sticker.png";
const brandAvatar = "/images/venkatesh-portrait.jpg";

const stack: { name: BrandName | "more"; label: string }[] = [
  { name: "react", label: "React" },
  { name: "next", label: "Next.js" },
  { name: "flutter", label: "Flutter" },
  { name: "node", label: "Node.js" },
  { name: "aws", label: "AWS" },
  { name: "typescript", label: "TypeScript" },
  { name: "mongodb", label: "MongoDB" },
  { name: "more", label: "More" },
];

export function Hero() {
  return (
    <div className="vp-page">
      <section className="vp-hero" id="home">
        <header className="vp-nav">
          <a className="vp-brand" href="#home">
            <Image src={brandAvatar} alt="Venkatesh Thanneeru" width={42} height={42} />
            Venkatesh
          </a>
          <div className="vp-availability">
            <i className="vp-dot" />
            Available for work
          </div>
          <nav className="vp-links" aria-label="Primary">
            <a href="#projects">Work</a>
            <a href="#services">Services</a>
            <a href="/contact">Contact</a>
          </nav>
          <a className="vp-talk" href="/contact" data-analytics="Let's connect" data-analytics-id="start_project">
            Let&apos;s connect
            <span className="vp-talk-arrow" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M3 7h8M7.5 3.5 11 7l-3.5 3.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </a>
        </header>
        <div className="vp-grid">
          <div className="vp-stage">
            <div className="vp-code">&lt;h1&gt;</div>
            <h1 className="vp-headline" id="home-title" aria-label="Venkatesh Thanneeru, Web and Mobile App Developer">
              {"VENKATESH".split("").map((letter, index) => (
                <span className="vp-letter" key={`${letter}-${index}`} style={{ animationDelay: `calc(var(--open, 0s) + ${index * 0.03}s)` }}>
                  {letter}
                </span>
              ))}
            </h1>
            <TagConnectors />
            <div className="vp-avatar">
              <Image src={portrait} alt="Illustrated portrait of Venkatesh" width={1312} height={1199} priority />
            </div>
            <div className="vp-tag vp-tag-1">
              <BrandLogo name="react" chip />
              <BrandLogo name="next" chip />
              React &amp; Next.js
            </div>
            <div className="vp-tag vp-tag-2">
              <BrandLogo name="flutter" chip />
              Flutter
            </div>
            <div className="vp-tag vp-tag-3">
              <BrandLogo name="react" chip />
              React Native
            </div>
            <div className="vp-tag vp-tag-4">
              <BrandLogo name="aws" chip />
              AWS Cloud
            </div>
            <div className="vp-bottom">
              <div className="vp-role">WEB &amp; MOBILE APP DEVELOPER</div>
              <div className="vp-actions">
                <a className="vp-primary" href="#projects">
                  View My Work <em>→</em>
                </a>
                <a className="vp-text" href="/contact" data-analytics="Get in Touch" data-analytics-id="contact">
                  Get in Touch
                </a>
              </div>
              <div className="vp-exp">
                <strong>5+</strong>
                <span>
                  Years building mobile
                  <br />
                  and web products
                </span>
              </div>
            </div>
          </div>
          <aside className="vp-panel">
            <h2 className="vp-intro">
              Hi, I&apos;m <span>Venkatesh.</span>
              <br />
              Web &amp; Mobile App Developer for startups, agencies, and businesses.
            </h2>
            <ul className="vp-features">
              <li>
                <b>▯</b> Mobile apps and web platforms
              </li>
              <li>
                <b>☁</b> APIs and cloud deployment
              </li>
              <li>
                <b>ϟ</b> From the first call through launch
              </li>
            </ul>
            <div className="vp-label">TECH STACK</div>
            <div className="vp-stack">
              {stack.map((item) =>
                item.name === "more" ? (
                  <a className="vp-tech" href="#services" key={item.label}>
                    <b>＋</b>
                    {item.label}
                  </a>
                ) : (
                  <div className="vp-tech" key={item.label}>
                    <BrandLogo name={item.name} />
                    {item.label}
                  </div>
                ),
              )}
            </div>
            <div className="vp-resume">
              <div className="vp-label">RÉSUMÉ</div>
              <div className="vp-card">
                <strong>Venkatesh Thanneeru</strong>
                <small>Web &amp; Mobile App Developer ·</small>
                <a
                  className="vp-download"
                  href="/Venkatesh_resume.pdf"
                  download="Venkatesh_resume.pdf"
                  data-analytics="Download CV"
                  data-analytics-id="resume_download"
                >
                  Download CV <span>↓</span>
                </a>
              </div>
              <div className="vp-foot">
                <a
                  href="/Venkatesh_resume.pdf"
                  data-analytics="View resume PDF"
                  data-analytics-id="resume_view"
                >
                  VIEW PDF
                </a>
                <span>
                  <strong>AVAILABLE FOR WORK</strong>
                  <br />
                  
                </span>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
