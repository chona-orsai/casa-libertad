import { getCampaignProgress } from "@/lib/campaign-stats";
import { updateCampaignAmigos } from "./actions";

export async function CampaignCounter() {
  const progress = await getCampaignProgress();

  return (
    <section className="admin-rise mb-8 border-b border-[var(--admin-rule)] pb-6">
      <p className="m-0 mb-3 text-[0.72rem] font-bold tracking-[1.6px] text-verde uppercase">
        Contador de la campaña 100 amigos
      </p>

      {progress === null ? (
        <p className="m-0 text-sm text-tierra" role="alert">
          No se pudo leer el contador. Revisá que exista la tabla{" "}
          <code>campaign_stats</code> en Supabase.
        </p>
      ) : (
        <form
          action={updateCampaignAmigos}
          className="flex flex-wrap items-end gap-3"
        >
          <label className="flex flex-col gap-1.5 text-sm text-body">
            Amigos actuales (meta {progress.meta})
            <input
              type="number"
              name="amigos"
              min={0}
              step={1}
              required
              defaultValue={progress.amigos}
              className="w-36 rounded-md border border-[var(--admin-rule)] bg-white px-3 py-2 font-display text-lg text-ink tabular-nums outline-none focus:border-[var(--admin-moss)]"
            />
          </label>
          <button
            type="submit"
            className="cursor-pointer rounded-full border-none bg-verde px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-verde-deep"
          >
            Guardar contador
          </button>
        </form>
      )}

      <p className="mt-3 mb-0 text-xs text-muted">
        Al guardar, la web se actualiza al momento. Solo cuentan los aportes
        mensuales; los aportes únicos no suman.
      </p>
    </section>
  );
}
