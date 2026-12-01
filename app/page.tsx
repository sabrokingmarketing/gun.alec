import type { Metadata } from "next";
import Image from "next/image";
import { site, whatsappLink } from "@/content/site";
import WhatsAppForm from "@/components/whatsapp-form";
import { ArrowIcon, ClockIcon, ExternalIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/icons";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { url: "/" },
};

export default function HomePage() {
  const { contact } = site;

  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden pb-28 pt-32 sm:pb-24 lg:items-center lg:pb-0">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/images/gun-collection.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="hero-img object-cover object-center"
          />
          <div className="absolute inset-0 bg-ink/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/20 lg:bg-gradient-to-r lg:from-ink lg:via-ink/85 lg:to-ink/10" />
        </div>

        <div className="wrap">
          <div className="max-w-3xl">
            <p
              data-enter
              style={{ "--d": 0 } as React.CSSProperties}
              className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-ink/50 px-4 py-2 text-sm font-semibold text-gold-bright backdrop-blur-sm"
            >
              <PinIcon className="size-4" />
              {site.hero.eyebrow}
            </p>

            <h1 className="display mt-6 text-[clamp(3.2rem,9vw,6.6rem)] text-bone">
              {site.hero.titleLines.map((line, i) => (
                <span
                  key={line}
                  data-enter
                  style={{ "--d": i + 1 } as React.CSSProperties}
                  className={`block ${i === site.hero.titleLines.length - 1 ? "text-gold" : ""}`}
                >
                  {line}
                </span>
              ))}
            </h1>

            <p
              data-enter
              style={{ "--d": 4 } as React.CSSProperties}
              className="mt-7 max-w-xl text-lg leading-relaxed text-bone/90 sm:text-xl"
            >
              {site.hero.lead}
            </p>

            <div data-enter style={{ "--d": 5 } as React.CSSProperties} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href={contact.phoneLink} className="btn btn-gold">
                <PhoneIcon />
                Call {contact.phoneDisplay}
              </a>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                <WhatsAppIcon />
                WhatsApp us
              </a>
            </div>

            <ul
              data-enter
              style={{ "--d": 6 } as React.CSSProperties}
              className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold uppercase tracking-[0.14em] text-muted"
            >
              {site.hero.tags.map((tag) => (
                <li key={tag} className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-gold" aria-hidden="true" />
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- SITUATIONS ---------- */}
      <section aria-labelledby="situations-title" className="bg-ink py-24 sm:py-32">
        <div className="wrap">
          <div data-reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 id="situations-title" className="display max-w-2xl text-[clamp(2.6rem,6vw,5rem)] text-bone">
              {site.situations.heading}
            </h2>
            <p className="max-w-sm text-lg text-muted">{site.situations.intro}</p>
          </div>

          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {site.situations.items.map((item, i) => (
              <li key={item.id} data-reveal style={{ "--d": i } as React.CSSProperties}>
                <a
                  href={whatsappLink(`Hi ${site.name}, ${item.title.toLowerCase()} I'd like some help.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`card-lift group flex h-full flex-col overflow-hidden rounded-3xl border ${
                    item.image ? "border-line bg-surface hover:border-gold/60" : "border-gold bg-gold text-ink"
                  }`}
                >
                  {item.image ? (
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={item.image}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                        className="card-img object-cover"
                      />
                    </div>
                  ) : (
                    <div className="flex aspect-[4/3] items-end p-7">
                      <span className="display text-[5.5rem] leading-none text-ink/90" aria-hidden="true">
                        Estate
                      </span>
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-7">
                    <h3 className={`display text-[1.9rem] ${item.image ? "text-bone" : "text-ink"}`}>{item.title}</h3>
                    <p className={`mt-3 flex-1 ${item.image ? "text-muted" : "text-ink/85"}`}>{item.text}</p>
                    <span
                      className={`mt-6 inline-flex items-center gap-2 font-bold ${
                        item.image ? "text-gold-bright" : "text-ink"
                      }`}
                    >
                      Ask us about this
                      <ArrowIcon className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- SERVICES ---------- */}
      <section id="services" aria-labelledby="services-title" className="border-y border-line bg-charcoal py-24 sm:py-32">
        <div className="wrap grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div data-reveal className="lg:sticky lg:top-32 lg:self-start">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-gold-bright">What we do</p>
            <h2 id="services-title" className="display mt-4 text-[clamp(3rem,7vw,6rem)] text-bone">
              {site.services.heading}
            </h2>
            <p className="mt-6 max-w-md text-lg text-muted">{site.services.intro}</p>
            <a href={contact.phoneLink} className="btn btn-gold mt-9">
              <PhoneIcon />
              Call {contact.phoneDisplay}
            </a>
          </div>

          <ol className="border-t border-line">
            {site.services.items.map((s, i) => (
              <li
                key={s.title}
                data-reveal
                style={{ "--d": i } as React.CSSProperties}
                className="group grid grid-cols-[3.5rem_1fr] gap-x-4 border-b border-line py-9 sm:grid-cols-[5rem_1fr]"
              >
                <span className="display text-4xl text-gold transition-transform duration-300 group-hover:-translate-y-0.5 sm:text-5xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="display text-[2rem] text-bone sm:text-[2.4rem]">{s.title}</h3>
                  <p className="mt-3 max-w-lg text-muted">{s.text}</p>
                  {s.points.length > 0 && (
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {s.points.map((p) => (
                        <li key={p} className="rounded-full border border-line bg-ink px-4 py-1.5 text-sm font-semibold text-bone/90">
                          {p}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
            <li data-reveal className="grid grid-cols-[3.5rem_1fr] gap-x-4 py-9 sm:grid-cols-[5rem_1fr]">
              <span className="display text-4xl text-gold sm:text-5xl">05</span>
              <div>
                <h3 className="display text-[2rem] text-bone sm:text-[2.4rem]">Other legal issues</h3>
                <p className="mt-3 max-w-lg text-muted">{site.partner.text}</p>
                <a
                  href={site.partner.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 font-bold text-gold-bright"
                >
                  <span className="link-draw">Visit {site.partner.name}</span>
                  <ExternalIcon />
                </a>
              </div>
            </li>
          </ol>
        </div>
      </section>

      {/* ---------- HOW IT WORKS ---------- */}
      <section id="how-it-works" aria-labelledby="steps-title" className="bg-ink py-24 sm:py-32">
        <div className="wrap">
          <h2 id="steps-title" data-reveal className="display text-[clamp(2.6rem,6vw,5rem)] text-bone">
            {site.steps.heading}
          </h2>

          <div data-reveal className="relative mt-16">
            <div className="step-line absolute left-0 right-0 top-[1.9rem] hidden h-px bg-gold/70 md:block" aria-hidden="true" />
            <ol className="grid gap-12 md:grid-cols-3 md:gap-10">
              {site.steps.items.map((step, i) => (
                <li key={step.title} className="relative">
                  <span className="display relative z-10 grid size-[3.8rem] place-items-center rounded-full border-2 border-gold bg-ink text-3xl text-gold">
                    {i + 1}
                  </span>
                  <h3 className="display mt-7 text-[2rem] text-bone">{step.title}</h3>
                  <p className="mt-3 max-w-xs text-muted">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ---------- VISIT (big type moment) ---------- */}
      <section id="visit" aria-labelledby="visit-title" className="relative isolate overflow-hidden bg-gold py-24 text-ink sm:py-32">
        <div className="wrap">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-ink">Visit our office</p>
          <h2 id="visit-title" data-reveal className="display mt-6 text-[clamp(3.2rem,11vw,10rem)]">
            <span className="mask-line" style={{ "--i": 0 } as React.CSSProperties}>
              <span>111 Commissioner</span>
            </span>
            <span className="mask-line" style={{ "--i": 1 } as React.CSSProperties}>
              <span>Street</span>
            </span>
            <span className="mask-line" style={{ "--i": 2 } as React.CSSProperties}>
              <span className="text-ink/70">Krugersdorp</span>
            </span>
          </h2>
          <div className="mt-10 flex flex-col gap-8 border-t border-ink/25 pt-8 md:flex-row md:items-center md:justify-between">
            <p className="max-w-md text-xl font-semibold">
              {contact.area}, {contact.landmark}.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={contact.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn bg-ink text-bone hover:bg-charcoal"
              >
                <PinIcon />
                Get directions
              </a>
              <a href={contact.phoneLink} className="btn border-[1.5px] border-ink/50 text-ink hover:border-ink hover:bg-ink/5">
                <PhoneIcon />
                Call {contact.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- CONTACT ---------- */}
      <section id="contact" aria-labelledby="contact-title" className="bg-ink py-24 sm:py-32">
        <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div data-reveal>
            <h2 id="contact-title" className="display text-[clamp(3rem,7vw,6rem)] text-bone">
              {site.contactSection.heading}
            </h2>
            <p className="mt-6 max-w-md text-lg text-muted">{site.contactSection.intro}</p>

            <ul className="mt-12 divide-y divide-line border-y border-line">
              <ContactRow icon={<PhoneIcon />} label="Phone" value={contact.phoneDisplay} href={contact.phoneLink} />
              <ContactRow
                icon={<WhatsAppIcon />}
                label="WhatsApp"
                value={contact.phoneDisplay}
                href={whatsappLink()}
                external
              />
              <ContactRow icon={<MailIcon />} label="Email" value={contact.email} href={`mailto:${contact.email}`} />
              <ContactRow
                icon={<PinIcon />}
                label="Address"
                value={`${contact.street}, ${contact.area} (${contact.landmark})`}
                href={contact.mapsLink}
                external
              />
              {contact.hours && <ContactRow icon={<ClockIcon />} label="Hours" value={contact.hours} />}
            </ul>
          </div>

          <div data-reveal style={{ "--d": 1 } as React.CSSProperties}>
            <WhatsAppForm />
          </div>
        </div>
      </section>
    </>
  );
}

function ContactRow({
  icon,
  label,
  value,
  href,
  external,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}) {
  const inner = (
    <>
      <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line text-gold-bright transition-colors group-hover:border-gold">
        {icon}
      </span>
      <span>
        <span className="block text-sm font-semibold uppercase tracking-[0.14em] text-muted">{label}</span>
        <span className="mt-0.5 block text-lg font-semibold text-bone">{value}</span>
      </span>
    </>
  );
  return (
    <li>
      {href ? (
        <a
          href={href}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="group flex items-center gap-5 py-5"
        >
          {inner}
        </a>
      ) : (
        <div className="flex items-center gap-5 py-5">{inner}</div>
      )}
    </li>
  );
}
