export function About() {
  return (
    <section id="about" className="container py-20 md:py-28">
      <div className="grid md:grid-cols-12 gap-10 items-center">
        <div className="md:col-span-7">
          <h2 className="font-decorative text-3xl md:text-5xl mb-4">About the mission</h2>
          <p className="text-muted-foreground leading-relaxed">
            Mission Veerangana empowers women to resist injustice and reclaim public spaces.
            Our focused, hands‑on self‑defence sessions build situational awareness, confidence,
            and simple tactics for real‑world situations. Workshops are safe, supportive, and led by experienced mentors.
          </p>
        </div>
        <div className="md:col-span-5">
          <div className="rounded-xl border border-border bg-card/60 p-6 shadow-[var(--shadow-elevate)]">
            <h3 className="font-semibold mb-2">Why it matters</h3>
            <p className="text-sm text-muted-foreground">
              Harm thrives on fear and silence. We champion preparedness, solidarity, and civic courage so everyone can move freely and safely.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}