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

/**
 * The site header. Wide screens show a row of links. At 800px and below, a Menu button
 * opens a full-screen red sheet. Both are the same list, styled in Nav.module.css.
 */
export default function Nav({ email, resume, location }: Props) {
  const pathname = usePathname();
  // "closing" lasts only while the sheet slides away. The closing animation is tied
  // to it, so rotating the phone or resizing the window can't set it off.
  const [menu, setMenu] = useState<"closed" | "open" | "closing">("closed");
  const open = menu === "open";
  const buttonRef = useRef<HTMLButtonElement>(null);
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");
  const close = () => setMenu((m) => (m === "open" ? "closing" : m));

  // Switching to the wide layout resets the menu at once, with no animation.
  useEffect(() => {
    const wide = window.matchMedia("not all and (max-width: 800px)");
    const reset = () => setMenu("closed");
    wide.addEventListener("change", reset);
    return () => wide.removeEventListener("change", reset);
  }, []);

  // While the phone menu is open: hold the page behind it still, keep keyboard
  // focus in the menu, and close on Escape or Back.
  useEffect(() => {
    if (!open) return;
    const behind = document.querySelectorAll<HTMLElement>("body > main, body > footer, body > .skip-link");
    const shut = () => setMenu("closing");
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      shut();
      buttonRef.current?.focus();
    };
    behind.forEach((el) => { el.inert = true; });
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    window.addEventListener("popstate", shut);
    return () => {
      behind.forEach((el) => { el.inert = false; });
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("popstate", shut);
    };
  }, [open]);

  return (
    <header className={menu === "closed" ? styles.header : `${styles.header} ${styles[menu]}`}>
      <Link href="/" className={styles.name} aria-label="Home" onClick={close}>
        <Image
          src="/wylogo-transparent.png"
          alt=""
          width={848}
          height={750}
          sizes="54px"
          loading="eager"
          className={styles.logo}
        />
      </Link>

      <button
        ref={buttonRef}
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-controls="main-menu"
        onClick={() => setMenu(open ? "closing" : "open")}
      >
        {open ? "Close" : "Menu"}
        <span className={styles.lines} aria-hidden="true" />
      </button>

      <nav id="main-menu" aria-label="Main" className={styles.nav}>
        <div
          className={styles.panel}
          onTransitionEnd={(e) => {
            if (e.target === e.currentTarget) setMenu((m) => (m === "closing" ? "closed" : m));
          }}
        >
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
