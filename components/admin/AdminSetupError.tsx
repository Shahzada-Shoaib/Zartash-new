type AdminSetupErrorProps = {
  message: string;
};

export default function AdminSetupError({ message }: AdminSetupErrorProps) {
  return (
    <main className="min-h-screen bg-zinc-50 p-6 text-zinc-900 sm:p-10">
      <div className="mx-auto w-full max-w-3xl rounded-xl border border-red-200 bg-white p-6">
        <h1 className="text-xl font-semibold text-red-700">Admin setup required</h1>
        <p className="mt-3 text-sm text-zinc-700">{message}</p>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-zinc-700">
          <li>Start local PostgreSQL.</li>
          <li>Set `DATABASE_URL` in `.env.local`.</li>
          <li>Run `postgres/schema.sql`.</li>
          <li>Restore catalog data from `data/export/catalog.json`.</li>
          <li>Refresh `/admin`.</li>
        </ol>
      </div>
    </main>
  );
}
