"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { serviceId, services } from "@/data/services";
import { FormattedEmail } from "@/components/ui/FormattedEmail";
import { WhatsAppGlyph, getWhatsAppChatHref } from "@/components/ui/WhatsAppLink";
import { withUtm } from "@/lib/seo";
import {
  getPublicContacts,
  isEmail,
  isHttpUrl,
  site,
  whatsappHref,
} from "@/lib/utils";

const serviceLabels: Record<string, string> = {
  "Mobile App Development": "Mobile apps",
  "Web Application Development": "Web apps",
  "Backend & API Engineering": "Backend & API",
  "SaaS & MVP Development": "SaaS & MVP",
  "Cloud Infrastructure & Deployment": "Cloud & deploy",
  "Application Modernization & Maintenance": "Maintenance",
};

const serviceLinks = services.map((service) => ({
  label: serviceLabels[service.title] ?? service.title,
  href: `/#${serviceId(service.title)}`,
}));

const brandLetters = site.shortName.split("");

export function Footer() {
  const pinRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const upperRef = useRef<HTMLDivElement>(null);
  const lowerRef = useRef<HTMLDivElement>(null);
  const nameWrapRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLAnchorElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);

  const paintHover = (index: number | null) => {
    const root = nameWrapRef.current;
    if (!root) return;
    root.querySelectorAll(".ft-char").forEach((node) => {
      const el = node as HTMLElement;
      el.classList.remove("is-active", "is-near", "is-mid");
      if (index === null) return;
      const i = Number(el.dataset.i);
      const dist = Math.abs(i - index);
      if (dist === 0) el.classList.add("is-active");
      else if (dist === 1) el.classList.add("is-near");
      else if (dist === 2) el.classList.add("is-mid");
    });
  };
  const year = 2026;
  const contacts = getPublicContacts();
  const email = isEmail(contacts.email) ? contacts.email : "";
  const linkedin = isHttpUrl(contacts.linkedin) ? contacts.linkedin : "";
  const github = isHttpUrl(contacts.github) ? contacts.github : "";
  const whatsapp = contacts.whatsapp ? whatsappHref(contacts.whatsapp) : "";
  const chatHref = getWhatsAppChatHref() || "/contact";
  const mailHref = email ? `mailto:${email}` : chatHref;
  const nameHref = email ? mailHref : chatHref;

  useEffect(() => {
    const pin = pinRef.current;
    const section = sectionRef.current;
    const upper = upperRef.current;
    const lower = lowerRef.current;
    const stage = section?.querySelector<HTMLElement>(".ft-stage");
    const meta = section?.querySelector<HTMLElement>(".ft-meta");
    if (!pin || !section || !upper || !lower || !stage || !meta) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let upperH = 0;
    let lowerH = 0;
    let metaH = 0;
    let stagePad = 0;
    let stageGap = 0;

    const measure = () => {
      const prevUpper = upper.style.maxHeight;
      const prevLower = lower.style.maxHeight;
      const prevUpperOp = upper.style.opacity;
      const prevLowerOp = lower.style.opacity;
      const prevSectionH = section.style.height;
      // Expand everything to measure the true full footer height.
      upper.style.maxHeight = "none";
      lower.style.maxHeight = "none";
      upper.style.opacity = "1";
      lower.style.opacity = "1";
      section.style.height = "auto";
      upperH = upper.scrollHeight;
      lowerH = lower.scrollHeight;
      metaH = meta.offsetHeight;
      const styles = getComputedStyle(stage);
      stagePad =
        (parseFloat(styles.paddingTop) || 0) + (parseFloat(styles.paddingBottom) || 0);
      stageGap = parseFloat(styles.gap) || 0;
      const contentH = Math.max(
        1,
        Math.ceil(stagePad + upperH + metaH + lowerH + stageGap * 2),
      );
      // Pin always uses FULL content height so scrub runway stays available
      // even while upper/lower are still closed.
      pin.style.height = `${contentH}px`;
      upper.style.maxHeight = prevUpper;
      lower.style.maxHeight = prevLower;
      upper.style.opacity = prevUpperOp;
      lower.style.opacity = prevLowerOp;
      section.style.height = prevSectionH;
    };

    const update = () => {
      raf = 0;

      const viewH = window.innerHeight;
      const pinRect = pin.getBoundingClientRect();
      const pinH = Math.max(1, pin.offsetHeight);

      // Peel over the pin distance: 0 as the pin enters, 1 when it has settled.
      // Works for content-height pins (no empty 100vh void) and tall pins alike.
      let peel = Math.min(1, Math.max(0, (viewH - pinRect.top) / pinH));
      if (pinRect.bottom <= viewH + 1) peel = 1;

      // Hold Available-only briefly, then open upper + lower together.
      // Slightly earlier open on short viewports so mobile still feels the scrub.
      const openStart = window.matchMedia("(max-width: 980px)").matches ? 0.06 : 0.12;
      const opened = Math.min(1, Math.max(0, (peel - openStart) / (1 - openStart)));
      const progress = reduced ? 1 : opened * opened * (3 - 2 * opened);
      const fill = reduced ? 1 : peel;

      const up = Math.round(upperH * progress);
      const low = Math.round(lowerH * progress);
      // Gaps: upper↔meta and meta↔lower only once those blocks have opened.
      const gaps = stageGap * (progress > 0.01 ? 2 : 1);
      const panelH = Math.max(
        0,
        Math.round(stagePad + metaH + up + low + gaps),
      );

      section.style.setProperty("--ft-fill", fill.toFixed(4));
      section.style.setProperty("--ft-p", progress.toFixed(4));
      // Grow from Available outward — never a full-viewport empty panel.
      section.style.height = `${panelH}px`;
      upper.style.maxHeight = `${up}px`;
      lower.style.maxHeight = `${low}px`;
      upper.style.opacity = String(progress);
      lower.style.opacity = String(progress);
      section.classList.toggle("is-in", progress > 0.08 || fill > 0.02);
      if (progress > 0.45) section.classList.add("is-name");
      else section.classList.remove("is-name");
    };

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(update);
    };

    const onResize = () => {
      measure();
      onScroll();
    };

    measure();
    update();
    const remasure = window.setTimeout(onResize, 120);
    document.fonts?.ready?.then(onResize).catch(() => undefined);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("scroll", onScroll, { passive: true, capture: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.clearTimeout(remasure);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("scroll", onScroll, true);
    };
  }, []);

  useEffect(() => {
    const wrap = nameWrapRef.current;
    const section = sectionRef.current;
    if (!wrap) return;

    const fit = () => {
      const names = [...wrap.querySelectorAll<HTMLElement>(".ft-name")];
      const available = wrap.clientWidth;
      if (available <= 0 || !names.length) return;

      names.forEach((name) => {
        name.style.fontSize = "100px";
      });

      // Measure the real letter row (solid), fall back to sizer.
      const solid = wrap.querySelector<HTMLElement>(".ft-name-solid-layer");
      const sizer = wrap.querySelector<HTMLElement>(".ft-name-sizer");
      const measured = Math.max(
        solid?.scrollWidth || 0,
        sizer?.scrollWidth || 0,
        1,
      );

      // Keep a little room for text-stroke / sub-pixel so the last letter stays in view.
      const next = Math.max(28, ((available - 12) / measured) * 100);
      names.forEach((name) => {
        name.style.fontSize = `${next}px`;
      });
    };

    fit();
    const frame = requestAnimationFrame(fit);
    const observer = new ResizeObserver(fit);
    observer.observe(wrap);
    window.addEventListener("resize", fit);
    document.fonts?.ready?.then(fit).catch(() => undefined);

    let mo: MutationObserver | null = null;
    if (section) {
      mo = new MutationObserver(() => {
        if (section.classList.contains("is-name")) fit();
      });
      mo.observe(section, { attributes: true, attributeFilter: ["class"] });
    }

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      mo?.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, []);

  useEffect(() => {
    const wrap = nameWrapRef.current;
    const cursor = cursorRef.current;
    if (!wrap || !cursor) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let active = false;
    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;

    const tick = () => {
      x += (tx - x) * (reduced ? 1 : 0.18);
      y += (ty - y) * (reduced ? 1 : 0.18);
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const show = () => {
      active = true;
      wrap.classList.add("is-hover");
      cursor.classList.add("is-on");
    };
    const hide = () => {
      active = false;
      wrap.classList.remove("is-hover");
      cursor.classList.remove("is-on");
      paintHover(null);
    };
    const move = (event: PointerEvent) => {
      tx = event.clientX;
      ty = event.clientY;
      if (!active) show();
    };

    wrap.addEventListener("pointerenter", show);
    wrap.addEventListener("pointerleave", hide);
    wrap.addEventListener("pointermove", move);
    return () => {
      cancelAnimationFrame(raf);
      wrap.removeEventListener("pointerenter", show);
      wrap.removeEventListener("pointerleave", hide);
      wrap.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <div ref={pinRef} className="ft-pin">
      <footer ref={sectionRef} className="ft-section">
        <div className="ft-stage">
          <div ref={upperRef} className="ft-upper">
            <div className="ft-hello">
              <p className="ft-kicker">Say hello</p>
              <div className="ft-channels">
                {email ? (
                  <a className="ft-email" href={mailHref}>
                    <span>
                      <FormattedEmail email={email} />
                    </span>
                    <i aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path
                          d="M3 7h8M7.5 3.5 11 7l-3.5 3.5"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </i>
                  </a>
                ) : null}
                {email && whatsapp ? (
                  <span className="ft-sep" aria-hidden="true">
                    |
                  </span>
                ) : null}
                {whatsapp ? (
                  <a
                    className="wa-chat ft-wa"
                    href={chatHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="wa-chat-icon" aria-hidden="true">
                      <WhatsAppGlyph size={18} />
                    </span>
                    <span className="wa-chat-label">WhatsApp</span>
                  </a>
                ) : null}
              </div>
            </div>

            <div className="ft-cols">
              <nav className="ft-col" aria-label="Site">
                <p>Site</p>
                <ul>
                  <li>
                    <Link href="/about">About</Link>
                  </li>
                  <li>
                    <Link href="/works">Works</Link>
                  </li>
                  <li>
                    <Link href="/projects">Projects</Link>
                  </li>
                  <li>
                    <Link href="/#services">Services</Link>
                  </li>
                  <li>
                    <Link href="/contact">Contact</Link>
                  </li>
                </ul>
              </nav>

              <nav className="ft-col" aria-label="Services">
                <p>Services</p>
                <ul>
                  {serviceLinks.map((item) => (
                    <li key={item.href}>
                      <a href={item.href}>{item.label}</a>
                    </li>
                  ))}
                </ul>
              </nav>

              <nav className="ft-col" aria-label="Follow">
                <p>Follow</p>
                <ul>
                  {linkedin ? (
                    <li>
                      <a
                        href={withUtm(linkedin, {
                          source: "linkedin",
                          medium: "social",
                          campaign: "portfolio",
                          content: "footer",
                        })}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-analytics="LinkedIn"
                        data-analytics-id="linkedin"
                      >
                        LinkedIn
                      </a>
                    </li>
                  ) : null}
                  {github ? (
                    <li>
                      <a
                        href={withUtm(github, {
                          source: "github",
                          medium: "social",
                          campaign: "portfolio",
                          content: "footer",
                        })}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-analytics="GitHub"
                        data-analytics-id="github"
                      >
                        GitHub
                      </a>
                    </li>
                  ) : null}
                  {whatsapp ? (
                    <li>
                      <a
                        href={withUtm(whatsapp, {
                          source: "website",
                          medium: "whatsapp",
                          campaign: "portfolio",
                          content: "footer",
                        })}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-analytics="WhatsApp"
                        data-analytics-id="whatsapp"
                      >
                        WhatsApp
                      </a>
                    </li>
                  ) : null}
                </ul>
              </nav>
            </div>
          </div>

          <div className="ft-meta">
            <p>
              <i />
              {site.availability}
            </p>
            <p>Working with clients worldwide</p>
          </div>

          <div ref={lowerRef} className="ft-lower">
            <div ref={nameWrapRef} className="ft-name-wrap">
              {/* Layout sizer */}
              <div className="ft-name ft-name-sizer" aria-hidden="true">
                {site.shortName}
              </div>

              {/* Outline only ABOVE the top divider */}
              <div className="ft-outline-clip" aria-hidden="true">
                <div className="ft-name ft-name-outline-layer">
                  {brandLetters.map((letter, index) => (
                    <span
                      key={`o-${letter}-${index}`}
                      className="ft-char-mask"
                      style={{ ["--i" as string]: index }}
                    >
                      <span className="ft-char" data-i={index}>
                        {letter}
                      </span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Solid only BELOW the top divider */}
              <div className="ft-name-clip">
                <a
                  ref={nameRef}
                  className="ft-name ft-name-solid-layer"
                  href={nameHref}
                  aria-label={`Contact ${site.shortName}`}
                  {...(nameHref.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  onPointerLeave={() => paintHover(null)}
                >
                  {brandLetters.map((letter, index) => (
                    <span
                      key={`f-${letter}-${index}`}
                      className="ft-char-mask"
                      style={{ ["--i" as string]: index }}
                    >
                      <span
                        className="ft-char"
                        data-i={index}
                        onPointerEnter={() => paintHover(index)}
                      >
                        {letter}
                      </span>
                    </span>
                  ))}
                  <span className="ft-name-sr">{site.shortName}</span>
                </a>
              </div>
            </div>

            <div className="ft-bottom">
              <p>
                © {year} {site.name}. All rights reserved.
              </p>
              <div className="ft-legal">
                <Link href="/privacy">Privacy</Link>
                <Link href="/terms">Terms</Link>
                <Link
                  href="/#home"
                  onClick={(event) => {
                    if (window.location.pathname !== "/") return;
                    event.preventDefault();
                    document.getElementById("home")?.scrollIntoView({ behavior: "smooth" });
                    window.history.replaceState(null, "", "/#home");
                  }}
                >
                  Back to top ↑
                </Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
      <span ref={cursorRef} className="ft-cursor" aria-hidden="true" />
    </div>
  );
}
