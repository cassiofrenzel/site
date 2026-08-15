"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { href: "/", label: "Início" },
  { href: "/clube", label: "Clube" },
  { href: "/historia", label: "História" },
  { href: "/noticias", label: "Notícias" },
  { href: "/estadio", label: "Estádio" },
];

function isCurrentPath(pathname: string, href: string) {
  if (href === "/") return pathname === href;
  return pathname.startsWith(href);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const firstLink = useRef<HTMLAnchorElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstLink.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }

      if (event.key === "Tab") {
        const links = Array.from(menu.current?.querySelectorAll<HTMLAnchorElement>("a") ?? []);
        const first = links[0];
        const last = links.at(-1);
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
  }, [open]);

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

        <nav className="desktop-nav" aria-label="Navegação principal">
          {navigation.map((item) => (
            <Link
              key={item.href}
              aria-current={isCurrentPath(pathname, item.href) ? "page" : undefined}
              href={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          ref={toggle}
          className="nav-toggle"
          type="button"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
      </div>

      <div
        ref={menu}
        className={`mobile-menu ${open ? "is-open" : ""}`}
        id="mobile-menu"
        aria-hidden={!open}
        aria-modal={open || undefined}
        role={open ? "dialog" : undefined}
      >
        <span className="mobile-menu-year" aria-hidden="true">1909</span>
        <nav aria-label="Navegação móvel">
          {navigation.map((item, index) => (
            <Link
              key={item.href}
              ref={index === 0 ? firstLink : undefined}
              aria-current={isCurrentPath(pathname, item.href) ? "page" : undefined}
              href={item.href}
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
            >
              <span>0{index + 1}</span>
              {item.label}
            </Link>
          ))}
        </nav>
        <p>Guri Teimoso · Desde 1909</p>
      </div>
    </header>
  );
}
