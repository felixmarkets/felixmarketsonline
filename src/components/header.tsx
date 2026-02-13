"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Activity } from "lucide-react";

const links = [
  { href: "/hakkimizda", label: "Kurumsal" },
  { href: "/hizmetler", label: "Piyasalar" },
  { href: "/yatirim-rehberi", label: "Eğitim" },
  { href: "/blog", label: "Gündem" },
  { href: "/iletisim", label: "Destek" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto flex items-center justify-between h-14 px-5">
        <Link href="/" className="flex items-center gap-1.5">
          <Activity className="h-5 w-5 text-emerald" />
          <span className="text-base font-semibold tracking-tight text-slate-dark">
            FM<span className="text-emerald">Online</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-6">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-[13px] font-medium text-gray-500 hover:text-emerald transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href="https://felixmarketsglobal.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[13px] font-medium text-gray-500 hover:text-emerald transition-colors"
          >
            Giriş Yap
          </a>
          <a
            href="https://felixmarketsglobal.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center h-8 px-4 text-[13px] font-medium text-white bg-emerald hover:bg-emerald-dark rounded-md transition-colors"
          >
            Hesap Aç
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden p-1.5 text-gray-600"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-5 py-4 space-y-1">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-2 text-sm text-gray-600 hover:text-emerald"
            >
              {l.label}
            </Link>
          ))}
          <div className="pt-3 flex gap-2">
            <a
              href="https://felixmarketsglobal.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center py-2 text-sm border border-emerald text-emerald rounded-md"
            >
              Giriş Yap
            </a>
            <a
              href="https://felixmarketsglobal.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center py-2 text-sm bg-emerald text-white rounded-md"
            >
              Hesap Aç
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
