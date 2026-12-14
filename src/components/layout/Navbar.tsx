"use client";

import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { FormattedEmail } from "@/components/ui/FormattedEmail";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { serviceId, services } from "@/data/services";
import { getPublicContacts, isEmail } from "@/lib/utils";

const brandAvatar = "/images/venkatesh-portrait.jpg";

export function Navbar() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [pastHero, setPastHero] = useState(!onHome);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const bar = useRef<HTMLElement>(null);
  const servicesMenuId = useId();
  const contacts = getPublicContacts();
  const email = isEmail(contacts.email) ? contacts.email : "";
  const mailHref = email ? `mailto:${email}` : "";

  useEffect(() => {
    if (!onHome) {
      setPastHero(true);
      return;
    }
    const hero = document.querySelector(".vp-hero");
    const update = () => {
      if (!hero) {
        setPastHero(true);
        return;
      }
      setPastHero(hero.getBoundingClientRect().bottom <= 72);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [onHome]);

  useEffect(() => {
    if (!servicesOpen && !menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setServicesOpen(false);
        setMenuOpen(false);
      }
    };
    const onPointer = (event: PointerEvent) => {
      if (!bar.current?.contains(event.target as Node)) {
        setServicesOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [servicesOpen, menuOpen]);

  function hrefFor(id: string) {
    return onHome ? `#${id}` : `/#${id}`;
  }

  function closeMenus() {
    setServicesOpen(false);
    setMenuOpen(false);
  }

  const shown = pastHero;

  return (
    <header ref={bar} className={shown ? "site-bar" : "site-bar is-away"} inert={shown ? undefined : true}>
      <div className="site-left">
        <a className="site-brand" href={onHome ? "#home" : "/"}>
          <Image src={brandAvatar} alt="Venkatesh Thanneeru" width={32} height={32} />
          Venkatesh
        </a>
        <div className="site-meta">
          <p className="site-avail">
            <i aria-hidden="true" />
            Available for work
          </p>
          <div className="site-channels">
            {email ? (
              <a className="site-mail" href={mailHref}>
                <FormattedEmail email={email} />
              </a>
            ) : null}
            {email ? <span className="site-sep" aria-hidden="true">|</span> : null}
            <WhatsAppLink className="site-wa" />
          </div>
        </div>
      </div>
      <div className="site-tools">
        <nav className="site-pill" aria-label="Primary">
          <a
            href="/works"
            className={pathname === "/works" ? "is-active" : undefined}
            onClick={closeMenus}
          >
            Works
          </a>
          <div
            className="site-drop"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
            onFocus={() => setServicesOpen(true)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setServicesOpen(false);
            }}
          >
            <a
              className="site-drop-link"
              href={hrefFor("services")}
              aria-expanded={servicesOpen}
              aria-controls={servicesMenuId}
              onClick={(event) => {
                if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
                event.preventDefault();
                setServicesOpen((open) => !open);
              }}
            >
              Services
              <svg viewBox="0 0 12 12" aria-hidden="true">
                <path d="M2.2 4.4 6 8.1l3.8-3.7" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <div className="site-menu" id={servicesMenuId} hidden={!servicesOpen}>
              {services.map((service) => (
                <a key={service.title} href={hrefFor(serviceId(service.title))} onClick={closeMenus}>
                  {service.title}
                </a>
              ))}
            </div>
          </div>
          <a
            href="/contact"
            className={pathname === "/contact" ? "is-active" : undefined}
            onClick={closeMenus}
          >
            Contact
          </a>
        </nav>
        <a className="site-start" href="/contact" onClick={closeMenus}>
          Start a project
          <span aria-hidden="true">→</span>
        </a>
        <button
          type="button"
          className="site-menu-btn"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {menuOpen ? (
        <nav className="site-mobile" aria-label="Mobile">
          <div className="site-mobile-meta">
            <p className="site-avail">
              <i aria-hidden="true" />
              Available for work
            </p>
            <div className="site-channels">
              {email ? (
                <a className="site-mail" href={mailHref} onClick={closeMenus}>
                  <FormattedEmail email={email} />
                </a>
              ) : null}
              {email ? <span className="site-sep" aria-hidden="true">|</span> : null}
              <WhatsAppLink className="site-wa" onClick={closeMenus} />
            </div>
          </div>
          <a href="/works" onClick={closeMenus}>
            Works
          </a>
          <a href={hrefFor("services")} onClick={closeMenus}>
            Services
          </a>
          {services.map((service) => (
            <a key={service.title} href={hrefFor(serviceId(service.title))} onClick={closeMenus}>
              {service.title}
            </a>
          ))}
          <a href="/contact" onClick={closeMenus}>
            Contact
          </a>
          <a className="site-start" href="/contact" onClick={closeMenus}>
            Start a project
            <span aria-hidden="true">→</span>
          </a>
        </nav>
      ) : null}
    </header>
  );
}
