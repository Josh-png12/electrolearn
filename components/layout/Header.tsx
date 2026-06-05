"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import ThemeToggle from "@/components/shared/ThemeToggle";
import SearchBar from "@/components/shared/SearchBar";
import LevelBadge from "@/components/LevelBadge";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/calculadora", label: "Calculadora" },
  { href: "/componentes", label: "Componentes" },
  { href: "/glosario", label: "Glosario" },
  { href: "/roadmap", label: "Roadmap" },
  { href: "/mi-progreso", label: "Mi Progreso" },
];

const subjects = [
  { href: "/materias/electronica", label: "Electrónica Básica", dot: "#3b82f6" },
  { href: "/materias/arduino",     label: "Arduino",            dot: "#00d4aa" },
];

export default function Header() {
  const pathname = usePathname();
  const [subjectsOpen, setSubjectsOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header
      className="sticky top-0 z-50 transition-colors duration-300"
      style={{
        background: "rgba(10,14,26,0.85)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div className="container mx-auto px-4 h-16 flex items-center justify-between max-w-7xl gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 group-hover:scale-105"
            style={{
              background: "rgba(0,212,170,0.1)",
              border: "1px solid rgba(0,212,170,0.3)",
              boxShadow: "0 0 12px rgba(0,212,170,0.12)",
            }}
          >
            {/* SVG chip icon */}
            <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4">
              <rect x="5" y="5" width="10" height="10" rx="2" stroke="#00d4aa" strokeWidth="1.5" />
              <rect x="8" y="8" width="4" height="4" rx="0.5" fill="rgba(0,212,170,0.5)" />
              <line x1="5" y1="8" x2="2" y2="8" stroke="#00d4aa" strokeWidth="1.2" strokeLinecap="round" />
              <line x1="5" y1="12" x2="2" y2="12" stroke="#00d4aa" strokeWidth="1.2" strokeLinecap="round" />
              <line x1="15" y1="8" x2="18" y2="8" stroke="#00d4aa" strokeWidth="1.2" strokeLinecap="round" />
              <line x1="15" y1="12" x2="18" y2="12" stroke="#00d4aa" strokeWidth="1.2" strokeLinecap="round" />
              <line x1="8" y1="5" x2="8" y2="2" stroke="#00d4aa" strokeWidth="1.2" strokeLinecap="round" />
              <line x1="12" y1="5" x2="12" y2="2" stroke="#00d4aa" strokeWidth="1.2" strokeLinecap="round" />
              <line x1="8" y1="15" x2="8" y2="18" stroke="#00d4aa" strokeWidth="1.2" strokeLinecap="round" />
              <line x1="12" y1="15" x2="12" y2="18" stroke="#00d4aa" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </div>
          <span
            className="font-bold text-lg tracking-tight"
            style={{ fontFamily: "var(--font-display)", color: "var(--text)" }}
          >
            Electro<span style={{ color: "var(--primary)" }}>Learn</span>
          </span>
        </Link>

        {/* Nav */}
        <nav className="hidden md:flex gap-1 items-center flex-1 justify-center">
          {navLinks.slice(0, 1).map(link => (
            <NavLink key={link.href} href={link.href} active={isActive(link.href)}>
              {link.label}
            </NavLink>
          ))}

          {/* Materias dropdown */}
          <div className="relative" onMouseEnter={() => setSubjectsOpen(true)} onMouseLeave={() => setSubjectsOpen(false)}>
            <button
              className="flex items-center gap-1 text-sm font-medium px-3 py-1.5 rounded-lg transition-all duration-200"
              style={{
                color: isActive("/materias") ? "var(--primary)" : "var(--text-muted)",
                background: isActive("/materias") ? "rgba(0,212,170,0.08)" : "transparent",
              }}
            >
              Materias
              <ChevronDown
                className="w-3.5 h-3.5 transition-transform duration-200"
                style={{ transform: subjectsOpen ? "rotate(180deg)" : "rotate(0deg)" }}
              />
            </button>

            {subjectsOpen && (
              <div
                className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-52 rounded-xl shadow-2xl overflow-hidden"
                style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
              >
                {subjects.map(s => (
                  <Link
                    key={s.href}
                    href={s.href}
                    className="flex items-center gap-3 px-4 py-3 text-sm transition-colors"
                    style={{ color: "var(--text-muted)" }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "var(--surface-2)"; (e.currentTarget as HTMLElement).style.color = "var(--text)"; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = "var(--text-muted)"; }}
                  >
                    <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: s.dot }} />
                    {s.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {navLinks.slice(1).map(link => (
            <NavLink key={link.href} href={link.href} active={isActive(link.href)}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Right */}
        <div className="flex items-center gap-2">
          <LevelBadge />
          <div className="hidden md:block">
            <SearchBar />
          </div>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

function NavLink({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="relative text-sm font-medium px-3 py-1.5 rounded-lg transition-all duration-200 group"
      style={{
        color: active ? "var(--primary)" : "var(--text-muted)",
        background: active ? "rgba(0,212,170,0.08)" : "transparent",
      }}
      onMouseEnter={e => { if (!active) (e.currentTarget as HTMLElement).style.color = "var(--text)"; }}
      onMouseLeave={e => { if (!active) (e.currentTarget as HTMLElement).style.color = "var(--text-muted)"; }}
    >
      {children}
      {active && (
        <span
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full"
          style={{ background: "var(--primary)" }}
        />
      )}
    </Link>
  );
}
