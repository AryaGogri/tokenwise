
"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Layers3,
  ArrowUpRight,
  Menu,
  X,
} from "lucide-react";

const links = [
  { name: "Features", href: "/#features" },
  { name: "How it works", href: "/#how-it-works" },
  { name: "Calculator", href: "/calculator" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-[#080d0b]/90 backdrop-blur-xl">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6"
      >
        <Link
          href="/"
          className="flex items-center gap-3"
        >
          <div className="rounded-xl bg-emerald-500/10 p-2.5">
            <Layers3
              className="text-emerald-400"
              size={24}
            />
          </div>

          <span className="text-xl font-bold tracking-tight">
            Token
            <span className="text-emerald-400">
              Wise
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm text-zinc-400 transition-colors hover:text-white"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <Link
          href="/calculator"
          className="hidden items-center gap-2 rounded-xl bg-emerald-400 px-5 py-3 text-sm font-semibold text-[#080d0b] transition-colors hover:bg-emerald-300 md:flex"
        >
          Get started
          <ArrowUpRight size={16} />
        </Link>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 text-white md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="border-t border-white/5 px-6 py-5 md:hidden"
        >
          <div className="flex flex-col gap-5">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-sm text-zinc-300"
              >
                {link.name}
              </Link>
            ))}

            <Link
              href="/calculator"
              onClick={() => setOpen(false)}
              className="rounded-xl bg-emerald-400 px-5 py-3 text-center font-semibold text-black"
            >
              Get started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
