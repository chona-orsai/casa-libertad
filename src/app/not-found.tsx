import type { Metadata } from "next";
import Link from "next/link";
import { ChalkFilter } from "@/components/ChalkFilter";
import { Logo } from "@/components/Logo";
import { SiteFooter } from "@/components/SiteFooter";
import { btn, btnOutline, wrap } from "@/lib/styles";

export const metadata: Metadata = {
  title: "Página no encontrada — Casa Liber",
  description:
    "La página que buscás no existe o se movió. Volvé al inicio de Casa Liber.",
};

export default function NotFound() {
  return (
    <>
      <ChalkFilter />
      <main className="relative flex min-h-dvh flex-col overflow-hidden bg-crema">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(232,164,74,0.22),transparent_55%),radial-gradient(ellipse_at_90%_80%,rgba(45,106,79,0.14),transparent_50%)]"
        />

        <header className={`${wrap} relative z-10 pt-8 sm:pt-10`}>
          <Link href="/" aria-label="Casa Liber — inicio" className="no-underline">
            <Logo />
          </Link>
        </header>

        <section
          className={`${wrap} relative z-10 flex flex-1 flex-col items-center justify-center py-16 text-center sm:py-24`}
        >
          <p
            aria-hidden
            className="font-display text-[clamp(5rem,16vw,9rem)] leading-none font-semibold text-tierra/90"
          >
            404
          </p>
          <p className="mt-4 mb-4 text-[0.8rem] font-bold tracking-[1.5px] text-verde uppercase">
            Error 404
          </p>
          <h1 className="max-w-[18ch] text-balance text-[clamp(2rem,5vw,3.25rem)] leading-[1.15]">
            Esta página no existe
          </h1>
          <p className="mt-4 max-w-[38ch] text-[1.05rem] text-body">
            Puede que el enlace esté roto o que la página se haya movido. Pero
            el camino de vuelta siempre está abierto.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link className={btn} href="/">
              Volver al inicio
            </Link>
            <Link className={btnOutline} href="/#programas">
              Cómo trabajamos
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
