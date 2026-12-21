import { query } from "@/lib/db";

export async function checkDatabaseConnection() {
  try {
    const data = await query<{ id: string }>("select id from health_check limit 1");
    return {
      ok: true,
      data,
      error: null,
    };
  } catch (error) {
    return {
      ok: false,
      data: null,
      error: error instanceof Error ? error.message : "Database connection failed.",
    };
  }
}
