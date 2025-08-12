import { gallery } from "@/data/gallery";

export function Gallery() {
  return (
    <section id="gallery" className="container py-20 md:py-28">
      <h2 className="font-decorative text-3xl md:text-5xl mb-10 text-center">Gallery</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
        {gallery.map((g, i) => (
          <figure key={i} className="overflow-hidden rounded-lg border border-border bg-card">
            <img src={g.src} alt={g.alt} loading="lazy" className="w-full h-full object-cover transition-transform duration-300 hover:scale-105" />
          </figure>
        ))}
      </div>
    </section>
  );
}