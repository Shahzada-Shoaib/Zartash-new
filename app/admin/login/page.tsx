export default async function AdminLoginPage({ searchParams }: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-50 px-6 text-zinc-900">
      <form action="/admin/login" method="post" className="w-full max-w-sm space-y-5 rounded-xl border border-zinc-200 bg-white p-8">
        <h1 className="text-2xl font-semibold">Admin login</h1>
        <label className="block text-sm">
          Username
          <input name="username" autoComplete="username" required className="mt-2 w-full rounded-md border border-zinc-200 p-3" />
        </label>
        <label className="block text-sm">
          Password
          <input name="password" type="password" autoComplete="current-password" required className="mt-2 w-full rounded-md border border-zinc-200 p-3" />
        </label>
        {error && <p role="alert" className="text-sm text-red-700">
          {error === "setup" ? "Set admin credentials in env first." : "Incorrect username or password."}
        </p>}
        <button className="w-full rounded-md bg-zinc-900 py-3 text-sm text-white">Sign in</button>
      </form>
    </main>
  );
}
