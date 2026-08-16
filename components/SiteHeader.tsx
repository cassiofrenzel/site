"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { SocialLinks } from "@/components/SocialLinks";
import { SiteLink as Link } from "@/components/SiteLink";

const clubLinks = [
  { href: "/clube", label: "O Clube" },
  { href: "/historia", label: "História" },
  { href: "/elenco", label: "Elenco" },
];

const mainLinks = [
  { href: "/noticias", label: "Notícias" },
  { href: "/ingressos", label: "Ingressos" },
  { href: "/socio", label: "Sócio" },
  { href: "/patrocinios", label: "Patrocínios" },
];

function isCurrentPath(pathname: string, href: string) {
  if (href === "/") return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [clubOpen, setClubOpen] = useState(false);
  const firstMobileLink = useRef<HTMLAnchorElement>(null);
  const mobileMenu = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const clubDropdown = useRef<HTMLDivElement>(null);
  const clubButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (!clubDropdown.current?.contains(event.target as Node)) setClubOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstMobileLink.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        toggle.current?.focus();
        return;
      }

      if (event.key === "Tab") {
        const controls = Array.from(
          mobileMenu.current?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? [],
        );
        const first = controls[0];
        const last = controls.at(-1);
        if (!first || !last) return;

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const focusClubLink = (position: "first" | "last") => {
    window.setTimeout(() => {
      const links = clubDropdown.current?.querySelectorAll<HTMLAnchorElement>(".club-dropdown-menu a");
      links?.[position === "first" ? 0 : links.length - 1]?.focus();
    }, 0);
  };

  return (
    <header className="header-shell">
      <div className="site-header container">
        <Link className="brand" href="/" aria-label="FBC Riograndense — início">
          <Image
            src="/brand/escudo-riograndense.jpeg"
            alt="Escudo do Football Club Riograndense"
            width={1254}
            height={1254}
            priority
          />
          <span>
            <strong>FBC Riograndense</strong>
            <small>Rio Grande · RS</small>
          </span>
        </Link>

        <div className="desktop-header-actions">
          <nav className="desktop-nav" aria-label="Navegação principal">
            <div
              className={`club-dropdown ${clubOpen ? "is-open" : ""}`}
              ref={clubDropdown}
            >
              <button
                ref={clubButton}
                aria-controls="club-dropdown-menu"
                aria-expanded={clubOpen}
                aria-haspopup="true"
                className={clubLinks.some((item) => isCurrentPath(pathname, item.href)) ? "is-current" : ""}
                onClick={() => setClubOpen((value) => !value)}
                onKeyDown={(event) => {
                  if (event.key === "ArrowDown") {
                    event.preventDefault();
                    setClubOpen(true);
                    focusClubLink("first");
                  } else if (event.key === "ArrowUp") {
                    event.preventDefault();
                    setClubOpen(true);
                    focusClubLink("last");
                  } else if (event.key === "Escape") {
                    setClubOpen(false);
                  }
                }}
                type="button"
              >
                Clube <span aria-hidden="true">⌄</span>
              </button>
              <div className="club-dropdown-menu" id="club-dropdown-menu">
                {clubLinks.map((item, index) => (
                  <Link
                    aria-current={isCurrentPath(pathname, item.href) ? "page" : undefined}
                    href={item.href}
                    key={item.href}
                    tabIndex={clubOpen ? 0 : -1}
                    onClick={() => setClubOpen(false)}
                    onKeyDown={(event) => {
                      const links = Array.from(
                        clubDropdown.current?.querySelectorAll<HTMLAnchorElement>(".club-dropdown-menu a") ?? [],
                      );
                      if (event.key === "ArrowDown") {
                        event.preventDefault();
                        links[(index + 1) % links.length]?.focus();
                      } else if (event.key === "ArrowUp") {
                        event.preventDefault();
                        links[(index - 1 + links.length) % links.length]?.focus();
                      } else if (event.key === "Escape") {
                        setClubOpen(false);
                        clubButton.current?.focus();
                      }
                    }}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            {mainLinks.map((item) => (
              <Link
                key={item.href}
                aria-current={isCurrentPath(pathname, item.href) ? "page" : undefined}
                href={item.href}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <SocialLinks className="header-social-links" />
        </div>

        <button
          ref={toggle}
          className="nav-toggle"
          type="button"
          aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          onClick={() => setMobileOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
      </div>

      <div
        ref={mobileMenu}
        className={`mobile-menu ${mobileOpen ? "is-open" : ""}`}
        id="mobile-menu"
        aria-hidden={!mobileOpen}
        aria-modal={mobileOpen || undefined}
        role={mobileOpen ? "dialog" : undefined}
      >
        <button
          aria-label="Fechar menu"
          className="mobile-menu-backdrop"
          onClick={() => setMobileOpen(false)}
          tabIndex={-1}
          type="button"
        />
        <div className="mobile-menu-panel">
          <span className="mobile-menu-year" aria-hidden="true">1909</span>
          <nav aria-label="Navegação móvel">
            <Link
              ref={firstMobileLink}
              aria-current={pathname === "/" ? "page" : undefined}
              href="/"
              tabIndex={mobileOpen ? 0 : -1}
              onClick={() => setMobileOpen(false)}
            >
              Início
            </Link>
            <div className="mobile-menu-group">
              <p>Clube</p>
              {clubLinks.map((item) => (
                <Link
                  aria-current={isCurrentPath(pathname, item.href) ? "page" : undefined}
                  href={item.href}
                  key={item.href}
                  tabIndex={mobileOpen ? 0 : -1}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            {mainLinks.map((item) => (
              <Link
                key={item.href}
                aria-current={isCurrentPath(pathname, item.href) ? "page" : undefined}
                href={item.href}
                tabIndex={mobileOpen ? 0 : -1}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mobile-social-block">
            <p>Siga o Guri</p>
            <SocialLinks />
          </div>
          <p className="mobile-menu-signature">Guri Teimoso · Desde 1909</p>
        </div>
      </div>
    </header>
  );
}
