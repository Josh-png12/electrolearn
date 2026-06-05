"use client";

import Link from "next/link";
import { Subject } from "@/lib/mock-data";
import { ArrowRight } from "lucide-react";

const colorByIndex: Record<number, { strip: string; badge: string; text: string }> = {
  0: { strip: "#3b82f6", badge: "rgba(59,130,246,0.12)", text: "#60a5fa" },
  1: { strip: "#00d4aa", badge: "rgba(0,212,170,0.1)",   text: "#00d4aa" },
  2: { strip: "#f59e0b", badge: "rgba(245,158,11,0.1)",  text: "#f59e0b" },
  3: { strip: "#8b5cf6", badge: "rgba(139,92,246,0.1)",  text: "#a78bfa" },
};

export default function SubjectCard({ subject, index = 0 }: { subject: Subject; index?: number }) {
  const colors = colorByIndex[index % 4];

  return (
    <Link href={`/materias/${subject.id}`} className="block group h-full">
      <div
        className="h-full flex flex-col rounded-2xl border overflow-hidden transition-all duration-300 hover:-translate-y-1"
        style={{
          background: "var(--surface)",
          borderColor: "var(--border)",
        }}
        onMouseEnter={e => {
          (e.currentTarget as HTMLElement).style.borderColor = `${colors.strip}55`;
          (e.currentTarget as HTMLElement).style.boxShadow = `0 8px 40px ${colors.strip}18`;
        }}
        onMouseLeave={e => {
          (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
          (e.currentTarget as HTMLElement).style.boxShadow = "none";
        }}
      >
        {/* Color strip */}
        <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, ${colors.strip}cc, ${colors.strip}44)` }} />

        {/* Image */}
        <div className="h-48 relative overflow-hidden">
          <div className="absolute inset-0 z-10" style={{ background: "linear-gradient(to top, rgba(10,14,26,0.85), transparent)" }} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={subject.imageUrl}
            alt={subject.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute top-3 right-3 z-20">
            <span
              className="text-xs font-bold px-3 py-1 rounded-full border backdrop-blur-sm"
              style={{ background: colors.badge, borderColor: `${colors.strip}40`, color: colors.text }}
            >
              {subject.projects.length} {subject.projects.length === 1 ? "proyecto" : "proyectos"}
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 flex flex-col flex-1">
          <h3
            className="text-xl font-extrabold mb-2 transition-colors duration-200"
            style={{ fontFamily: "var(--font-display)", color: "var(--text)" }}
          >
            {subject.name}
          </h3>
          <p className="text-sm leading-relaxed mb-6 flex-1 line-clamp-3" style={{ color: "var(--text-muted)" }}>
            {subject.description}
          </p>
          <div className="flex items-center text-sm font-semibold" style={{ color: colors.text }}>
            Ver proyectos
            <ArrowRight className="w-4 h-4 ml-1 transition-transform duration-200 group-hover:translate-x-1" />
          </div>
        </div>
      </div>
    </Link>
  );
}
