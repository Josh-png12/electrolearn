"use client";

import { useState, useEffect, useCallback } from "react";

export interface Level {
  name: string;
  minPoints: number;
  color: string;
  icon: string;
}

export const LEVELS: Level[] = [
  { name: "Aprendiz",  minPoints: 0,   color: "#94a3b8", icon: "🔩" },
  { name: "Técnico",   minPoints: 101, color: "#3b82f6", icon: "⚡" },
  { name: "Ingeniero", minPoints: 301, color: "#8b5cf6", icon: "🔬" },
  { name: "Experto",   minPoints: 601, color: "#00d4aa", icon: "🏆" },
];

export function getLevel(points: number): Level {
  return [...LEVELS].reverse().find(l => points >= l.minPoints) ?? LEVELS[0];
}

const STORAGE_KEY = "electrolearn-points";

export function usePoints() {
  const [points, setPoints] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setPoints(parseInt(saved, 10) || 0);
    } catch {
      // localStorage not available
    }
  }, []);

  const addPoints = useCallback((amount: number) => {
    setPoints(prev => {
      const next = prev + amount;
      try {
        localStorage.setItem(STORAGE_KEY, String(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const resetPoints = useCallback(() => {
    setPoints(0);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  const level = getLevel(points);
  const nextLevel = LEVELS.find(l => l.minPoints > points);
  const progressToNext = nextLevel
    ? Math.min(100, Math.round(((points - level.minPoints) / (nextLevel.minPoints - level.minPoints)) * 100))
    : 100;

  return { points, level, nextLevel, progressToNext, addPoints, resetPoints, mounted };
}
