"use client";

import { useState, useEffect, useRef, useCallback } from "react";

export function useNotes(projectId: string) {
  const [notes, setNotes] = useState<Record<number, string>>({});
  const timers = useRef<Record<number, ReturnType<typeof setTimeout>>>({});

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const allKeys = Object.keys(localStorage).filter(k =>
        k.startsWith(`notes-${projectId}-`)
      );
      const loaded: Record<number, string> = {};
      for (const key of allKeys) {
        const idx = parseInt(key.split("-").pop() ?? "", 10);
        if (!isNaN(idx)) {
          loaded[idx] = localStorage.getItem(key) ?? "";
        }
      }
      setNotes(loaded);
    } catch {
      // ignore
    }
  }, [projectId]);

  const setNote = useCallback(
    (stepIndex: number, value: string) => {
      // Optimistic update
      setNotes(prev => ({ ...prev, [stepIndex]: value }));

      // Clear existing debounce timer for this step
      if (timers.current[stepIndex]) {
        clearTimeout(timers.current[stepIndex]);
      }

      // Debounce persist by 500ms
      timers.current[stepIndex] = setTimeout(() => {
        try {
          if (value.trim()) {
            localStorage.setItem(`notes-${projectId}-${stepIndex}`, value);
          } else {
            localStorage.removeItem(`notes-${projectId}-${stepIndex}`);
          }
        } catch {
          // ignore
        }
        delete timers.current[stepIndex];
      }, 500);
    },
    [projectId]
  );

  const getNote = useCallback(
    (stepIndex: number) => notes[stepIndex] ?? "",
    [notes]
  );

  return { getNote, setNote };
}
