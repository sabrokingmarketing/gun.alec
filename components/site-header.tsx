"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { PhoneIcon } from "./icons";

const nav = [
  { href: "/#services", label: "Services" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#visit", label: "Visit us" },
  { href: "/#contact", label: "Contact" },
];

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled
          ? "border-b border-line/70 bg-ink/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-6 sm:h-20">
        <Link href="/" aria-label={`${site.name} home`} className="shrink-0">
          <Image
            src="/images/logo.png"
            alt={site.name}
            width={442}
            height={212}
            priority
            className="h-11 w-auto sm:h-14 lg:h-16"
          />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-[0.95rem] font-semibold text-bone/85">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="link-draw py-1 transition-colors hover:text-bone">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a href={site.contact.phoneLink} className="btn btn-gold min-h-11 px-4 text-[0.95rem] sm:px-5">
          <PhoneIcon className="size-[1.1rem]" />
          <span className="hidden sm:inline">{site.contact.phoneDisplay}</span>
          <span className="sm:hidden">Call us</span>
        </a>
      </div>
    </header>
  );
}
