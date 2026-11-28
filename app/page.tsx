import { getNowStatus } from "@/lib/now";

export default async function Home() {
  const now = await getNowStatus();

  return (
    <main className="min-h-screen p-10 font-mono text-sm">
      <h1 className="mb-4 text-xl">pranshugupta.in — wiring test</h1>
      <pre>{JSON.stringify(now, null, 2)}</pre>
    </main>
  );
}