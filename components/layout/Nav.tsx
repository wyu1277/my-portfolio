"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Nav.module.css";

const links = [
  { href: "/work", label: "Work" },
  { href: "/creative", label: "Creative" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

// Email, resume, and location come from Site settings in Keystatic.
type Props = { email?: string; resume?: string; location?: string };

export default function Nav({ email, resume, location }: Props) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");
  const close = () => setOpen(false);

  // While the phone menu is open: hold the page behind it still, keep keyboard
  // focus in the menu, and close on Escape, Back, or a switch to the wide layout.
  useEffect(() => {
    if (!open) return;
    const behind = document.querySelectorAll<HTMLElement>("body > main, body > footer, body > .skip-link");
    const wide = window.matchMedia("not all and (max-width: 800px)");
    const shut = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    behind.forEach((el) => { el.inert = true; });
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    window.addEventListener("popstate", shut);
    wide.addEventListener("change", shut);
    return () => {
      behind.forEach((el) => { el.inert = false; });
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("popstate", shut);
      wide.removeEventListener("change", shut);
    };
  }, [open]);

  return (
    <header className={open ? `${styles.header} ${styles.open}` : styles.header}>
      <Link href="/" className={styles.name} aria-label="Home" onClick={close}>
        <Image
          src="/wylogo-transparent.png"
          alt=""
          width={848}
          height={750}
          priority
          className={styles.logo}
        />
      </Link>

      <button
        ref={buttonRef}
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-controls="main-menu"
        onClick={() => setOpen((o) => !o)}
      >
        {open ? "Close" : "Menu"}
        <span className={styles.lines} aria-hidden="true" />
      </button>

      <nav id="main-menu" aria-label="Main" className={styles.nav}>
        <div className={styles.panel}>
          <ul className={styles.list}>
            {links.map((l, i) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={l.href === "/contact" ? `${styles.link} ${styles.contact}` : styles.link}
                  aria-current={isActive(l.href) ? "page" : undefined}
                  onClick={close}
                >
                  <span className={styles.number} aria-hidden="true">0{i + 1}</span>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className={styles.extras}>
            <p>Designer + front-end developer{location ? `, ${location}` : ""}</p>
            <div className={styles.buttons}>
              {email && <a href={`mailto:${email}`} className={styles.primary}>Email me</a>}
              {resume && <a href={resume} className={styles.secondary}>Resume</a>}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
