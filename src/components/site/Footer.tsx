import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="container py-10 grid md:grid-cols-2 gap-6">
        <div>
          <h3 className="font-display text-xl">{siteConfig.name}</h3>
          <p className="text-sm text-muted-foreground mt-2">{siteConfig.tagline}. Practical self‑defence for everyday safety.</p>
        </div>
        <div className="md:justify-self-end text-sm text-muted-foreground">
          <p>Contact: info@example.com</p>
          <p>Partners: Universities and community organizations</p>
        </div>
      </div>
      <div className="text-center text-xs text-muted-foreground pb-6">© {new Date().getFullYear()} Mission Veerangana</div>
    </footer>
  );
}
