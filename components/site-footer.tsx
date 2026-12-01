import Image from "next/image";
import Link from "next/link";
import { site, whatsappLink } from "@/content/site";

export default function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line bg-charcoal">
      <div className="wrap grid gap-12 py-16 md:grid-cols-[1.2fr_1fr_1fr] md:py-20">
        <div>
          <Image src="/images/logo.png" alt={site.name} width={442} height={212} className="h-20 w-auto" />
          <p className="mt-5 max-w-xs text-muted">{site.tagline} in Krugersdorp.</p>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-gold-bright">Contact</h2>
          <ul className="mt-5 space-y-3 text-bone/90">
            <li>
              <a href={site.contact.phoneLink} className="link-draw">Phone: {site.contact.phoneDisplay}</a>
            </li>
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="link-draw">
                WhatsApp: {site.contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.contact.email}`} className="link-draw">{site.contact.email}</a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-gold-bright">Visit</h2>
          <address className="mt-5 not-italic leading-relaxed text-bone/90">
            <a href={site.contact.mapsLink} target="_blank" rel="noopener noreferrer" className="link-draw">
              {site.contact.street}
              <br />
              {site.contact.area}
            </a>
            <br />
            <span className="text-muted">({site.contact.landmark})</span>
          </address>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="wrap flex flex-col gap-3 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. Other legal services:{" "}
            <a href={site.partner.url} target="_blank" rel="noopener noreferrer" className="link-draw text-bone/90">
              {site.partner.name}
            </a>
          </p>
          <Link href="/privacy-policy" className="link-draw self-start sm:self-auto">
            Privacy Policy (POPIA)
          </Link>
        </div>
      </div>
    </footer>
  );
}
