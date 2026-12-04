"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import type { AmigosProgress } from "@/lib/campaign";
import { btn } from "@/lib/styles";

const STORAGE_KEY = "casaliber_100amigos_popup_dismissed";

export function CampaignPopup({
  progress,
}: {
  progress: AmigosProgress | null;
}) {
  const [open, setOpen] = useState(false);

  const dismiss = useCallback(() => {
    setOpen(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignorar si sessionStorage está bloqueado
    }
  }, []);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY) === "1") return;
    } catch {
      // Si sessionStorage no está disponible, mostramos igualmente
    }

    const timer = window.setTimeout(() => setOpen(true), 900);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, dismiss]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="popup-100amigos-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) dismiss();
      }}
    >
      <div className="relative w-full max-w-[360px] overflow-hidden rounded-2xl border border-ink/10 bg-crema shadow-[0_20px_50px_rgba(43,33,27,0.3)]">
        <button
          type="button"
          onClick={dismiss}
          aria-label="Cerrar ventana"
          className="absolute top-2.5 right-2.5 z-10 flex size-8 cursor-pointer items-center justify-center rounded-full bg-ink/75 text-base font-bold text-white transition-colors hover:bg-ink"
        >
          ×
        </button>

        <img
          src="/images/100amigos/og_100amigos.jpg"
          alt="Campaña 100 amigos para Casa MAgMA"
          className="aspect-[1200/630] w-full object-cover"
        />

        <div className="p-5 text-center">
          <h2
            id="popup-100amigos-title"
            className="m-0 font-display text-[1.35rem] leading-tight font-bold text-ink"
          >
            100 amigos para Casa MAgMA
          </h2>

          <p className="mt-2 mb-0 text-[0.92rem] leading-snug text-body">
            Campaña de fin de año para sostener la casa todo el año.
            {progress !== null && (
              <>
                {" "}
                <strong className="text-verde">
                  Llevamos {progress.amigos} de {progress.meta}.
                </strong>
              </>
            )}
          </p>

          <div className="mt-4 flex flex-col gap-2">
            <Link
              href="/100amigos"
              onClick={dismiss}
              className={`${btn} w-full py-2.5 text-center text-[0.95rem]`}
            >
              Quiero sumarme →
            </Link>
            <button
              type="button"
              onClick={dismiss}
              className="cursor-pointer border-none bg-transparent py-1 text-xs font-semibold text-muted hover:text-ink"
            >
              Ahora no
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
