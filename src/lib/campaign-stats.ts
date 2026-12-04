import type { AmigosProgress } from "@/lib/campaign";
import { createAdminClient } from "@/lib/supabase/admin";

/**
 * Contador de la campaña guardado en Supabase (tabla campaign_stats, fila 1).
 * Solo usar en el servidor: usa la service role key.
 */

const CAMPAIGN_ROW_ID = 1;

export async function getCampaignProgress(): Promise<AmigosProgress | null> {
  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("campaign_stats")
      .select("amigos, meta")
      .eq("id", CAMPAIGN_ROW_ID)
      .maybeSingle();

    if (error || !data) return null;
    if (
      typeof data.amigos !== "number" ||
      typeof data.meta !== "number" ||
      data.meta <= 0
    ) {
      return null;
    }
    return { amigos: data.amigos, meta: data.meta };
  } catch {
    return null;
  }
}

export async function setCampaignAmigos(amigos: number) {
  const supabase = createAdminClient();
  const { error } = await supabase
    .from("campaign_stats")
    .update({ amigos })
    .eq("id", CAMPAIGN_ROW_ID);

  if (error) throw error;
}
