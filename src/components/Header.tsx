"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="flex justify-between">
      <div className="corner w-[3em] h-[3em]">
        <a
          href="https://svelte.dev/docs/kit"
          className="flex items-center justify-center w-full h-full"
        >
          <Image
            src="/images/svelte-logo.svg"
            alt="SvelteKit"
            width={32}
            height={32}
            className="w-[2em] h-[2em] object-contain"
          />
        </a>
      </div>

      <nav className="flex justify-center bg-[rgba(255,255,255,0.7)]">
        <svg
          viewBox="0 0 2 3"
          aria-hidden="true"
          className="w-[2em] h-[3em] block"
        >
          <path
            d="M0,0 L1,2 C1.5,3 1.5,3 2,3 L2,0 Z"
            className="fill-[rgba(255,255,255,0.7)]"
          />
        </svg>
        <ul className="relative p-0 m-0 h-[3em] flex justify-center items-center list-none bg-[rgba(255,255,255,0.7)] bg-contain">
          <NavItem href="/" pathname={pathname}>
            Home
          </NavItem>
          <NavItem href="/about" pathname={pathname}>
            About
          </NavItem>
          <NavItem
            href="/sverdle"
            pathname={pathname}
            activeCheck={(p) => p.startsWith("/sverdle")}
          >
            Sverdle
          </NavItem>
        </ul>
        <svg
          viewBox="0 0 2 3"
          aria-hidden="true"
          className="w-[2em] h-[3em] block"
        >
          <path
            d="M0,0 L0,3 C0.5,3 0.5,3 1,2 L2,0 Z"
            className="fill-[rgba(255,255,255,0.7)]"
          />
        </svg>
      </nav>

      <div className="corner w-[3em] h-[3em]">
        <a
          href="https://github.com/sveltejs/kit"
          className="flex items-center justify-center w-full h-full"
        >
          <Image
            src="/images/github.svg"
            alt="GitHub"
            width={32}
            height={32}
            className="w-[2em] h-[2em] object-contain"
          />
        </a>
      </div>
    </header>
  );
}

type NavItemProps = {
  href: string;
  children: React.ReactNode;
  pathname: string;
  activeCheck?: (pathname: string) => boolean;
};

function NavItem({ href, children, pathname, activeCheck }: NavItemProps) {
  const isActive = activeCheck ? activeCheck(pathname) : pathname === href;

  return (
    <li
      aria-current={isActive ? "page" : undefined}
      className={clsx(
        "relative h-full",
        isActive &&
          "before:content-[''] before:w-0 before:h-0 before:absolute before:top-0 before:left-[calc(50%-6px)] before:border-[6px] before:border-transparent before:border-t-[var(--color-theme-1)]"
      )}
    >
      <Link
        href={href}
        className={clsx(
          "flex h-full items-center px-[0.5rem] font-bold text-[0.8rem] uppercase tracking-[0.1em] no-underline transition-colors duration-200",
          isActive
            ? "text-[var(--color-text)]"
            : "text-[var(--color-text)] hover:text-[var(--color-theme-1)]"
        )}
      >
        {children}
      </Link>
    </li>
  );
}
