import Link from "next/link";
import type { AmigosProgress } from "@/lib/campaign";

export function CampaignBanner({
  progress,
}: {
  progress: AmigosProgress | null;
}) {
  return (
    <Link
      href="/100amigos"
      className="block w-full bg-miel px-4 py-2.5 text-center text-[0.9rem] leading-snug font-semibold text-ink no-underline transition-colors hover:bg-[#dfa042] sm:text-[0.95rem]"
    >
      <span>Campaña de fin de año: 100 amigos para Casa MAgMA. </span>
      {progress !== null && (
        <span>
          Llevamos {progress.amigos} de {progress.meta}.{" "}
        </span>
      )}
      <span className="underline underline-offset-2">Sumate →</span>
    </Link>
  );
}
