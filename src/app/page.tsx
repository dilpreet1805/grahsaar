import Logo from "@/components/Logo";

export default function Home() {
  return (
    <main className="grid min-h-dvh place-items-center p-6">
      <div className="flex flex-col items-center gap-4 text-center">
        <Logo size={120} animated/>
        <h1 className="font-serif text-4xl font-bold text-brand">Grahsaar</h1>
        <p className="text-muted">Your planets, read plainly</p>
        <span className="rounded-full bg-brand-tint px-3 py-1 text-sm text-gold-text">
           Phase 0 · setup done
        </span>
      </div>
    </main>
  );
}