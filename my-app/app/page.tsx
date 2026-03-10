export default function Home() {
  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold">Kalsoom SaaS 🔥</h1>
      <p className="mt-4">Authentication system with Next.js</p>

      <div className="mt-6 space-x-4">
        <a href="/signup" className="underline">
          Signup
        </a>
        <a href="/dashboard" className="underline">
          Dashboard
        </a>
      </div>
    </main>
  );
}
