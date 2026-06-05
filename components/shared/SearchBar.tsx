"use client";

import { useState, useRef, useEffect } from "react";
import { Search, BookOpen, Cpu } from "lucide-react";
import { useRouter } from "next/navigation";
import { mockData } from "@/lib/mock-data";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const results = query.trim().length < 1 ? [] : [
    ...mockData.filter(s => s.name.toLowerCase().includes(query.toLowerCase()))
      .map(s => ({ type: "subject" as const, id: s.id, title: s.name })),
    ...mockData.flatMap(s => s.projects.filter(p =>
      p.title.toLowerCase().includes(query.toLowerCase()))
      .map(p => ({ type: "project" as const, id: p.id, title: p.title, subjectId: s.id }))),
  ];

  const navigate = (item: typeof results[0]) => {
    if (item.type === "subject") router.push(`/materias/${item.id}`);
    else router.push(`/proyectos/${item.id}`);
    setQuery(""); setOpen(false);
  };

  return (
    <div className="relative" ref={ref}>
      <div
        className="flex items-center gap-2 rounded-xl px-3 py-2 transition-all w-44 md:w-56"
        style={{
          background: "rgba(255,255,255,0.05)",
          border: "1px solid var(--border)",
          outline: open ? "1px solid rgba(0,212,170,0.35)" : "none",
          boxShadow: open ? "0 0 0 3px rgba(0,212,170,0.08)" : "none",
        }}
      >
        <Search className="w-4 h-4 shrink-0" style={{ color: "var(--text-muted)" }} />
        <input
          type="text"
          placeholder="Buscar..."
          value={query}
          onChange={e => { setQuery(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          className="bg-transparent text-sm outline-none w-full placeholder:text-[var(--text-muted)]"
          style={{ color: "var(--text)" }}
        />
      </div>

      {open && results.length > 0 && (
        <div
          className="absolute top-full mt-2 left-0 w-72 rounded-xl shadow-2xl overflow-hidden z-50 animate-scale-in"
          style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
        >
          {results.map((item, i) => (
            <button
              key={i}
              onClick={() => navigate(item)}
              className="w-full flex items-center gap-3 px-4 py-3 transition-colors text-left"
              style={{ borderBottom: i < results.length - 1 ? "1px solid var(--border)" : "none" }}
              onMouseEnter={e => (e.currentTarget.style.background = "var(--surface-2)")}
              onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
            >
              {item.type === "subject" ? (
                <BookOpen className="w-4 h-4 shrink-0" style={{ color: "var(--primary)" }} />
              ) : (
                <Cpu className="w-4 h-4 shrink-0" style={{ color: "var(--secondary)" }} />
              )}
              <div>
                <p className="text-sm font-medium" style={{ color: "var(--text)" }}>{item.title}</p>
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>{item.type === "subject" ? "Materia" : "Proyecto"}</p>
              </div>
            </button>
          ))}
        </div>
      )}

      {open && query.trim().length > 0 && results.length === 0 && (
        <div
          className="absolute top-full mt-2 left-0 w-72 rounded-xl shadow-2xl p-4 z-50 text-sm"
          style={{ background: "var(--surface)", border: "1px solid var(--border)", color: "var(--text-muted)" }}
        >
          Sin resultados para &ldquo;{query}&rdquo;
        </div>
      )}
    </div>
  );
}
