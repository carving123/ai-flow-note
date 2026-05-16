"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "01 Intro", href: "/notes/intro-to-aiflownote" },
  { label: "02 AI Basics", href: "/notes/ai-basics" },
  { label: "03 AI Cases", href: "/notes/ai-cases" },
  { label: "04 Getting Started", href: "/notes/getting-started" },
  { label: "05 AI Risks", href: "/notes/ai-risks" },
  { label: "06 Deploy", href: "/" },
  { label: "07 Coding Plan", href: "/notes/coding-plan" },
  { label: "08 Writing", href: "/notes/writing" },
  { label: "09 Security", href: "/notes/security" },
  { label: "10 Skill Guide", href: "/notes/skill-guide" },
  { label: "11 Skill Pack", href: "/notes/prompt-basics" },
  { label: "12 Skill-Creator", href: "/notes/skill-creator" },
  { label: "13 Protection", href: "/notes/protection" }
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-sky-200 bg-white/95 shadow-sm backdrop-blur">
      <div className="flex h-[50px] items-center gap-5 overflow-x-auto px-5">
        <Link
          href="/"
          className="shrink-0 text-lg font-bold tracking-tight text-slate-800"
        >
          AIFlowNote - Notebook
        </Link>
        <nav className="flex min-w-max items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={
                item.href === pathname
                  ? "rounded-md bg-[#f08a00] px-4 py-2 text-sm font-bold text-white"
                  : "rounded-md px-4 py-2 text-sm font-bold text-slate-600 hover:bg-sky-50 hover:text-slate-900"
              }
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
