"use client";

import { useState, useRef, useEffect } from "react";
import { Maximize2, Minimize2, Share2, Check, MonitorPlay } from "lucide-react";
import TinkercadEmbed from "./TinkercadEmbed";

interface Props {
  src: string;
  title: string;
}

export default function SimulatorPanel({ src, title }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handler = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", handler);
    return () => document.removeEventListener("fullscreenchange", handler);
  }, []);

  const handleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else containerRef.current?.requestFullscreen();
  };

  const handleShare = async () => {
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div
      ref={containerRef}
      className="overflow-hidden shadow-2xl transition-all duration-200"
      style={{
        background: "var(--surface)",
        border: isFullscreen ? "none" : "1px solid var(--border)",
        borderRadius: isFullscreen ? 0 : "1rem",
      }}
    >
      {/* Top bar */}
      <div
        className="flex items-center gap-2 px-4 py-2.5 border-b"
        style={{ background: "var(--surface-2)", borderColor: "var(--border)" }}
      >
        {/* macOS dots */}
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full" style={{ background: "rgba(239,68,68,0.7)" }} />
          <div className="w-3 h-3 rounded-full" style={{ background: "rgba(245,158,11,0.7)" }} />
          <div className="w-3 h-3 rounded-full" style={{ background: "rgba(0,212,170,0.5)" }} />
        </div>

        {/* URL bar */}
        <div className="flex-1 mx-2">
          <div
            className="text-xs px-3 py-1 rounded-md text-center truncate"
            style={{
              background: "var(--bg)",
              border: "1px solid var(--border)",
              color: "var(--text-muted)",
              fontFamily: "var(--font-mono)",
            }}
          >
            tinkercad.com/embed
          </div>
        </div>

        <MonitorPlay className="w-4 h-4" style={{ color: "rgba(0,212,170,0.4)" }} />

        {/* Share */}
        <div className="relative flex items-center gap-1.5">
          {copied && (
            <span className="text-xs font-medium animate-fade-in whitespace-nowrap" style={{ color: "var(--primary)" }}>
              Link copiado ✓
            </span>
          )}
          <button
            onClick={handleShare}
            title="Compartir proyecto"
            className="p-1.5 rounded-lg transition-all"
            style={{ color: "var(--text-muted)" }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "var(--surface)"; (e.currentTarget as HTMLElement).style.color = "var(--primary)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = "var(--text-muted)"; }}
          >
            {copied ? <Check className="w-4 h-4" style={{ color: "var(--primary)" }} /> : <Share2 className="w-4 h-4" />}
          </button>
        </div>

        {/* Fullscreen */}
        <button
          onClick={handleFullscreen}
          title={isFullscreen ? "Salir del modo presentación" : "Modo Presentación"}
          className="p-1.5 rounded-lg transition-all"
          style={{ color: "var(--text-muted)" }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "var(--surface)"; (e.currentTarget as HTMLElement).style.color = "var(--primary)"; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = "var(--text-muted)"; }}
        >
          {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
        </button>
      </div>

      <TinkercadEmbed src={src} title={title} fullscreen={isFullscreen} />
    </div>
  );
}
