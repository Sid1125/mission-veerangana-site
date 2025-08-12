import qr from "@/assets/qr-placeholder.png";
import { siteConfig } from "@/config/site";

export function EventDetails() {
  const e = siteConfig.event;
  return (
    <section id="details" className="container py-20 md:py-28">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="font-decorative text-3xl md:text-5xl mb-4">Event details</h2>
          <ul className="space-y-2 text-muted-foreground">
            <li><span className="text-foreground font-semibold">Date:</span> {e.date}</li>
            <li><span className="text-foreground font-semibold">Time:</span> {e.startTime} – {e.endTime}</li>
            <li><span className="text-foreground font-semibold">Venue:</span> {e.location}, {e.city}</li>
            <li><span className="text-foreground font-semibold">Organizer:</span> {e.organizer}</li>
          </ul>
          <p className="mt-4 text-sm text-muted-foreground">Use the QR code to share the registration link.</p>
        </div>
        <figure className="justify-self-center">
          <img src={qr} alt="QR placeholder for Mission Veerangana registration" className="w-56 h-56 rounded-md border border-border shadow-[var(--shadow-elevate)]" loading="lazy" />
          <figcaption className="sr-only">QR placeholder</figcaption>
        </figure>
      </div>
    </section>
  );
}