"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/content/site";
import { ui } from "@/content/ui";
import { swapLocale, type Locale } from "@/lib/locale";

export function Header({ locale }: { locale: Locale }) {
  const copy = ui[locale];
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const links = (panel: boolean) =>
    nav.map((item, index) => {
      const href = `/${locale}${item.href}`;
      const current =
        item.href === "/program" ? pathname.startsWith(href) : pathname === href;
      return (
        <Link
          key={item.href}
          href={href}
          aria-current={current ? "page" : undefined}
          data-index={panel ? String(index + 1).padStart(2, "0") : undefined}
        >
          {copy.nav[item.key]}
        </Link>
      );
    });

  return (
    <>
      <header className="topbar">
        <Link href={`/${locale}`} className="wordmark">
          SERPENTINE
          <small>{copy.nav.home}</small>
        </Link>
        <nav className="nav-bar" aria-label={copy.nav.home}>
          {links(false)}
        </nav>
        <div className="bar-end">
          <div className="langs" aria-label={copy.language}>
            <Link href={swapLocale(pathname, "sq")} hrefLang="sq" aria-current={locale === "sq" ? "true" : undefined}>
              Shqip
            </Link>
            <span aria-hidden="true">/</span>
            <Link href={swapLocale(pathname, "en")} hrefLang="en" aria-current={locale === "en" ? "true" : undefined}>
              English
            </Link>
          </div>
          <button
            className="nav-toggle"
            type="button"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? copy.close : copy.menu}
          </button>
        </div>
      </header>
      <nav className={open ? "nav-panel open" : "nav-panel"} aria-label={copy.nav.home} hidden={!open}>
        {links(true)}
      </nav>
    </>
  );
}
