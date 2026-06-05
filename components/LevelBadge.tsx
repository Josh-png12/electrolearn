"use client";

import { usePoints } from "@/hooks/usePoints";

export default function LevelBadge() {
  const { points, level, mounted } = usePoints();

  if (!mounted) return null;

  return (
    <div
      className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border transition-all"
      style={{
        backgroundColor: `${level.color}18`,
        borderColor: `${level.color}40`,
        color: level.color,
      }}
      title={`${points} puntos`}
    >
      <span>{level.icon}</span>
      <span>{level.name}</span>
      <span
        className="opacity-60 font-mono text-[10px]"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        {points}pts
      </span>
    </div>
  );
}
