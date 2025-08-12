const topics = [
  { title: "Situational awareness", desc: "Read environments, avoid risk early, and de‑escalate when possible." },
  { title: "Strikes & targets", desc: "Simple, high‑percentage moves to create distance and escape." },
  { title: "Grabs & holds", desc: "Leverage‑based escapes from wrist, hair, and bear‑hug grabs." },
  { title: "Voice & mindset", desc: "Boundaries, assertiveness, and what to do after an incident." },
];

export function Teach() {
  return (
    <section id="teach" className="container py-20 md:py-28">
      <h2 className="font-decorative text-3xl md:text-5xl mb-10 text-center">What we teach</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {topics.map((t) => (
          <article key={t.title} className="rounded-xl border border-border bg-card/60 p-6 hover-scale focus-within:ring-2 focus-within:ring-ring">
            <h3 className="font-semibold text-lg mb-2">{t.title}</h3>
            <p className="text-sm text-muted-foreground">{t.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}