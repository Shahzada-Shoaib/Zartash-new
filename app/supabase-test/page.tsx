import { checkSupabaseConnection } from "@/lib/data/health";

export default async function SupabaseTestPage() {
  const result = await checkSupabaseConnection();

  return (
    <main className="min-h-screen bg-white p-8 text-zinc-900">
      <h1 className="mb-4 text-2xl font-semibold">Supabase Connection Test</h1>

      <p className="mb-2">
        Status:{" "}
        <span className={result.ok ? "text-green-700" : "text-red-700"}>
          {result.ok ? "Connected" : "Not connected"}
        </span>
      </p>

      {!result.ok && result.error && (
        <p className="mb-4 text-sm text-red-700">
          Error: {result.error}
          {" - "}
          Create a `health_check` table and add RLS policy if required.
        </p>
      )}

      <pre className="overflow-x-auto rounded border border-zinc-200 bg-zinc-50 p-4 text-sm">
        {JSON.stringify(result, null, 2)}
      </pre>
    </main>
  );
}
