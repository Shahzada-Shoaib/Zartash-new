import { createClient } from "@/lib/supabase/server";

export async function checkSupabaseConnection() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("health_check")
    .select("id")
    .limit(1);

  return {
    ok: !error,
    data: data ?? null,
    error: error?.message ?? null,
  };
}
