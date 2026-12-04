"use client";

import Link from "next/link";
import { useState } from "react";
import {
  MONTHLY_TIERS,
  ONE_TIME_OPTIONS,
  SHARE_WHATSAPP_URL,
  TRANSFER_ALIAS,
  WHATSAPP_URL,
  type AmigosProgress,
} from "@/lib/campaign";
import { btn, section, sectionAlt, wrap } from "@/lib/styles";

const GALLERY_IMAGES = [
  {
    src: "/images/100amigos/01_aca_jugamos.jpg",
    filename: "01_aca_jugamos.jpg",
    alt: "Dibujo infantil de juegos sobre una foto del jardín de Casa MAgMA",
  },
  {
    src: "/images/100amigos/02_aca_vivimos.jpg",
    filename: "02_aca_vivimos.jpg",
    alt: "Dibujo infantil de la vida cotidiana sobre una foto del jardín de Casa MAgMA",
  },
  {
    src: "/images/100amigos/03_aca_crecemos.jpg",
    filename: "03_aca_crecemos.jpg",
    alt: "Dibujo infantil de crecimiento sobre una foto del jardín de Casa MAgMA",
  },
  {
    src: "/images/100amigos/04_aca_cuidamos.jpg",
    filename: "04_aca_cuidamos.jpg",
    alt: "Dibujo infantil de cuidados sobre una foto del jardín de Casa MAgMA",
  },
];

function CampaignImage({
  src,
  filename,
  alt,
  priority = false,
  className = "",
}: {
  src: string;
  filename: string;
  alt: string;
  priority?: boolean;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex aspect-[4/5] w-full flex-col items-center justify-center rounded-2xl border border-dashed border-ink/20 bg-crema-alt px-4 text-center text-sm text-muted shadow-sm ${className}`}
      >
        <span className="font-semibold text-ink">Imagen pendiente</span>
        <span className="mt-1 font-mono text-xs opacity-75">{filename}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      onError={() => setFailed(true)}
      className={`aspect-[4/5] w-full rounded-2xl object-cover shadow-[0_12px_32px_rgba(43,33,27,0.12)] ${className}`}
    />
  );
}

function CopyAliasButton({
  compact = false,
}: {
  compact?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(TRANSFER_ALIAS);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback silencioso si el navegador bloquea clipboard
    }
  };

  if (compact) {
    return (
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-ink/15 bg-crema px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-verde hover:text-verde"
      >
        <span>Transferir · Alias: {TRANSFER_ALIAS}</span>
        <span className="rounded bg-ink/8 px-1.5 py-0.5 text-[0.7rem] font-bold text-verde">
          {copied ? "Copiado" : "Copiar"}
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-verde/30 bg-white px-4 py-2 text-sm font-bold text-verde transition-colors hover:bg-verde hover:text-white"
    >
      <span>{copied ? "¡Alias copiado!" : "Copiar alias"}</span>
    </button>
  );
}

export function Campaign100Amigos({
  progress,
}: {
  progress: AmigosProgress | null;
}) {
  const percentage =
    progress !== null
      ? Math.min(100, Math.max(0, Math.round((progress.amigos / progress.meta) * 100)))
      : null;

  return (
    <main>
      {/* B1. Hero */}
      <section className="py-10 sm:py-16">
        <div className={wrap}>
          <div className="grid items-center gap-8 md:grid-cols-[1.15fr_0.85fr] md:gap-12">
            <div>
              <span className="mb-3 inline-block rounded-full bg-miel/25 px-3.5 py-1 text-[0.8rem] font-bold tracking-[0.8px] text-ink uppercase">
                Campaña de fin de año · hasta el 6 de enero
              </span>
              <h1 className="font-display text-[2.2rem] leading-[1.12] font-bold text-ink sm:text-[3rem]">
                100 amigos para Casa MAgMA
              </h1>
              <p className="mt-4 text-[1.08rem] leading-relaxed text-body sm:text-[1.15rem]">
                En Casa MAgMA viven mamás que salieron de la cárcel con sus hijos
                chicos. Queremos que estas fiestas las pasen juntas, acompañadas
                por sus familias, y que el año que viene la casa pueda recibir a
                más. Para eso buscamos 100 personas que aporten todos los meses.
              </p>

              {progress !== null && percentage !== null && (
                <div className="mt-6 rounded-2xl border border-ink/10 bg-white/80 p-5 shadow-sm">
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="m-0 font-display text-[2rem] leading-none font-bold text-verde sm:text-[2.4rem]">
                      {progress.amigos}{" "}
                      <span className="text-[1.15rem] font-semibold text-ink/75 sm:text-[1.3rem]">
                        de {progress.meta} amigos
                      </span>
                    </p>
                    <span className="text-sm font-bold text-tierra">
                      {percentage}%
                    </span>
                  </div>
                  <div
                    className="mt-3 h-3.5 w-full overflow-hidden rounded-full bg-crema-alt"
                    role="progressbar"
                    aria-valuenow={progress.amigos}
                    aria-valuemin={0}
                    aria-valuemax={progress.meta}
                    aria-label={`${progress.amigos} de ${progress.meta} amigos`}
                  >
                    <div
                      className="h-full rounded-full bg-verde transition-[width] duration-500 ease-out"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              )}

              <div className="mt-6">
                <a
                  href="#aportar"
                  className={`${btn} w-full py-3.5 text-center text-[1.05rem] sm:w-auto sm:px-8`}
                >
                  Quiero ser uno de los 100
                </a>
              </div>
            </div>

            <div className="mx-auto w-full max-w-[380px] md:max-w-none">
              <CampaignImage
                src="/images/100amigos/06_aca_hay_lugar.jpg"
                filename="06_aca_hay_lugar.jpg"
                alt="Dibujo infantil de acá hay lugar sobre una foto del jardín de Casa MAgMA"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* B2. La cuenta */}
      <section className={sectionAlt}>
        <div className={`${wrap} max-w-[780px] text-center`}>
          <p className="m-0 font-display text-[1.55rem] leading-snug font-bold text-ink sm:text-[2rem]">
            100 amigos × $6.000 por mes = una casa sostenida todo el año.
          </p>
          <p className="mt-3.5 text-[1rem] text-body sm:text-[1.08rem]">
            Hoy los aportes que llegan no alcanzan para cubrir el mes completo.
            Con 100 amigos alcanzan, y podemos acompañar a más familias.
          </p>
        </div>
      </section>

      {/* B2b. El dato */}
      <section className={section}>
        <div className={`${wrap} max-w-[740px] text-center`}>
          <div className="font-display text-[5.5rem] leading-none font-bold text-tierra sm:text-[7rem]">
            0
          </div>
          <p className="mt-3 font-display text-[1.35rem] leading-snug font-semibold text-ink sm:text-[1.65rem]">
            Desde 2020 acompañamos a más de 30 mujeres. Ninguna volvió a
            delinquir.
          </p>
          <p className="mt-3 text-[0.98rem] text-muted">
            Así trabajamos: uno a uno, sosteniendo el vínculo entre cada mamá y
            sus hijos.
          </p>
        </div>
      </section>

      {/* Galería de 4 imágenes */}
      <section className="pb-12 sm:pb-16">
        <div className={wrap}>
          <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-5 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0">
            {GALLERY_IMAGES.map((img) => (
              <div
                key={img.filename}
                className="w-[78vw] max-w-[300px] shrink-0 snap-center md:w-auto md:max-w-none"
              >
                <CampaignImage
                  src={img.src}
                  filename={img.filename}
                  alt={img.alt}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* B3. Elegí tu aporte */}
      <section id="aportar" className={sectionAlt}>
        <div className={wrap}>
          <div className="mx-auto mb-8 max-w-[640px] text-center">
            <h2 className="font-display text-[1.9rem] leading-tight font-bold text-ink sm:text-[2.35rem]">
              Elegí cuánto sumar por mes
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {MONTHLY_TIERS.map((tier) => (
              <div
                key={tier.id}
                className={`flex flex-col justify-between rounded-2xl p-6 shadow-sm ${
                  tier.featured
                    ? "border-2 border-tierra bg-white shadow-[0_10px_28px_rgba(196,98,45,0.14)]"
                    : "border border-ink/10 bg-white"
                }`}
              >
                <div>
                  {tier.featured && (
                    <span className="mb-3 inline-block rounded-full bg-tierra/12 px-3 py-1 text-xs font-bold tracking-wide text-tierra uppercase">
                      Más elegido
                    </span>
                  )}
                  <h3 className="m-0 font-display text-[1.55rem] font-bold text-ink">
                    {tier.amountLabel}
                  </h3>
                  <p className="mt-2.5 text-[1rem] text-body">
                    {tier.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-col gap-3">
                  <a
                    href={tier.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${btn} w-full py-3.5 text-center text-[1rem]`}
                  >
                    {tier.buttonLabel}
                  </a>
                  <div className="flex justify-center">
                    <CopyAliasButton compact />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="mx-auto mt-6 max-w-[680px] text-center text-[0.95rem] text-body">
            El pago se renueva solo cada mes con Mercado Pago. Podés darte de
            baja cuando quieras. ¿Querés aportar otro monto o por transferencia?{" "}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-verde underline underline-offset-2 hover:text-verde-deep"
            >
              Escribinos por WhatsApp
            </a>
            .
          </p>

          {/* Bloque aporte único */}
          <div className="mx-auto mt-10 max-w-[680px] rounded-2xl border border-ink/10 bg-white/90 p-6 text-center shadow-sm sm:p-8">
            <h3 className="m-0 font-display text-[1.4rem] font-bold text-ink">
              ¿Preferís aportar una sola vez?
            </h3>
            <p className="mt-2 text-[0.98rem] text-body">
              Para estas fiestas, también podés hacer un aporte único.
            </p>

            <div className="mt-5 flex flex-wrap justify-center gap-3">
              {ONE_TIME_OPTIONS.map((option) => (
                <a
                  key={option.id}
                  href={option.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block min-w-[140px] cursor-pointer rounded-full border-2 border-verde bg-transparent px-6 py-3 text-[1rem] font-bold text-verde no-underline transition-colors hover:bg-verde hover:text-white"
                >
                  {option.label}
                </a>
              ))}
            </div>

            <div className="mt-6 rounded-xl bg-crema px-4 py-4 text-sm text-body">
              <p className="m-0 font-semibold text-ink">
                Datos para transferir
              </p>
              <p className="mt-1 mb-3 text-[0.98rem]">
                Alias:{" "}
                <strong className="font-mono text-ink">{TRANSFER_ALIAS}</strong>
              </p>
              <CopyAliasButton />
              <p className="mt-3 mb-0 text-[0.9rem] text-muted">
                Si querés,{" "}
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-verde underline underline-offset-2 hover:text-verde-deep"
                >
                  avisanos por WhatsApp
                </a>{" "}
                para poder agradecerte.
              </p>
            </div>

            <p className="mt-4 mb-0 text-xs text-muted">
              Los aportes únicos no suman al contador de 100: el contador cuenta
              solo a quienes aportan todos los meses.
            </p>
          </div>
        </div>
      </section>

      {/* B4. La historia */}
      <section className={section}>
        <div className={`${wrap} max-w-[780px]`}>
          <span className="mb-2 block text-[0.8rem] font-bold tracking-[1.5px] text-verde uppercase">
            La historia
          </span>
          <h2 className="font-display text-[1.9rem] leading-tight font-bold text-ink sm:text-[2.3rem]">
            La lógica del entorno
          </h2>
          <p className="mt-2 text-[0.98rem] text-muted">
            Luz tuvo a su hija Chiara estando presa, en plena pandemia. Pasó más
            de tres años entre pabellones con ella en brazos. Hoy vive en Casa
            MAgMA con cuatro de sus cinco hijos.
          </p>

          <blockquote className="my-6 rounded-r-2xl border-l-4 border-miel bg-crema-alt/75 px-5 py-5 text-[1.03rem] leading-relaxed text-ink italic sm:px-7">
            Mamá Luz quiere hacer en un día todo lo que no pudo hacer en tres
            años y medio de encierro con los chicos que conviven con ella:
            peinarlos, jugar, bañarlos, volver a peinarlos, cocinarles el
            desayuno, el almuerzo, la merienda, la cena, el postre, hacer
            pochoclos, mirar una peli, o sus programas favoritos, jugar,
            enojarse, retarlos, abrazarlos. Se cansa de pensar todo lo que tiene
            que hacer en un día. Y le encanta.
          </blockquote>

          <p className="my-6 font-display text-[1.35rem] leading-snug font-semibold text-verde-deep sm:text-[1.65rem]">
            &ldquo;Nunca tuve este entorno. Entorno que te escuche, que te dé
            amor, que no haya gritos, que se preocupe por vos. Con cero
            violencia.&rdquo;
          </p>

          <a
            href="https://medium.com/@nchampane/lal%C3%B3gica-del-entorno-f798108f5c55"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-bold text-tierra no-underline hover:underline"
          >
            Leer la historia completa →
          </a>
        </div>
      </section>

      {/* B5. Cómo funciona */}
      <section className={sectionAlt}>
        <div className={wrap}>
          <div className="grid items-center gap-8 md:grid-cols-[0.85fr_1.15fr] md:gap-12">
            <div className="mx-auto w-full max-w-[360px] md:order-2 md:max-w-none">
              <CampaignImage
                src="/images/100amigos/05_aca_empieza_el_dia.jpg"
                filename="05_aca_empieza_el_dia.jpg"
                alt="Dibujo infantil de acá empieza el día sobre una foto del jardín de Casa MAgMA"
              />
            </div>

            <div className="md:order-1">
              <h2 className="font-display text-[1.9rem] leading-tight font-bold text-ink sm:text-[2.25rem]">
                Cómo funciona
              </h2>
              <ol className="mt-6 m-0 list-none space-y-5 p-0">
                <li className="flex items-start gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-verde font-display text-lg font-bold text-white">
                    1
                  </span>
                  <p className="m-0 pt-1 text-[1.05rem] text-body">
                    <strong className="text-ink">Elegís tu aporte</strong> y
                    pagás con Mercado Pago (o por transferencia).
                  </p>
                </li>
                <li className="flex items-start gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-verde font-display text-lg font-bold text-white">
                    2
                  </span>
                  <p className="m-0 pt-1 text-[1.05rem] text-body">
                    <strong className="text-ink">Se renueva solo</strong> cada
                    mes. No tenés que hacer nada más.
                  </p>
                </li>
                <li className="flex items-start gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-verde font-display text-lg font-bold text-white">
                    3
                  </span>
                  <p className="m-0 pt-1 text-[1.05rem] text-body">
                    <strong className="text-ink">
                      Te contamos cómo va la casa
                    </strong>
                    , una vez por mes.
                  </p>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* B6. Quiénes somos */}
      <section className={section}>
        <div className={`${wrap} max-w-[760px] text-center`}>
          <h2 className="font-display text-[1.75rem] font-bold text-ink sm:text-[2rem]">
            Quiénes somos
          </h2>
          <p className="mt-3 text-[1.05rem] leading-relaxed text-body">
            Casa Liber (Asociación Civil Casa Libertad) acompaña desde 2020 a
            mujeres y a sus hijos en la salida del encierro. Casa MAgMA es
            nuestra casa convivencial: una alternativa a la prisión para madres
            con hijos pequeños, donde la crianza y el vínculo se sostienen.
          </p>
          <div className="mt-5">
            <Link
              href="/"
              className="font-bold text-verde no-underline hover:underline"
            >
              Conocé más sobre Casa Liber →
            </Link>
          </div>
        </div>
      </section>

      {/* B7. Compartir */}
      <section className="bg-verde py-12 text-white sm:py-14">
        <div className={`${wrap} max-w-[680px] text-center`}>
          <p className="m-0 font-display text-[1.45rem] leading-snug font-semibold text-white sm:text-[1.75rem]">
            ¿No podés aportar ahora? Nos ayudás igual: mandáselo a alguien que
            sí.
          </p>
          <div className="mt-6">
            <a
              href={SHARE_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-7 py-3.5 text-[1.02rem] font-bold text-white no-underline shadow-[0_6px_20px_rgba(0,0,0,0.2)] transition-transform hover:-translate-y-0.5"
            >
              Compartir por WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
