"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";

interface Props {
  src: string;
  title: string;
  fullscreen?: boolean;
}

export default function TinkercadEmbed({ src, title, fullscreen }: Props) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative w-full">
      {!loaded && (
        <div
          className="absolute inset-0 flex flex-col items-center justify-center bg-[var(--surface)] z-10"
          style={{ minHeight: fullscreen ? "calc(100vh - 50px)" : undefined }}
        >
          <Loader2 className="w-10 h-10 text-emerald-400 animate-spin mb-3" />
          <p className="text-sm text-slate-500">Cargando simulador Tinkercad...</p>
        </div>
      )}

      <iframe
        src={src}
        width="100%"
        frameBorder="0"
        marginWidth={0}
        marginHeight={0}
        scrolling="no"
        loading="lazy"
        title={`Simulador – ${title}`}
        onLoad={() => setLoaded(true)}
        className="w-full block"
        style={{
          minHeight: fullscreen ? "calc(100vh - 50px)" : undefined,
          height: fullscreen ? "calc(100vh - 50px)" : "500px",
        }}
      />
    </div>
  );
}
