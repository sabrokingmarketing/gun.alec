import type { Metadata } from "next";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses and protects your personal information under the Protection of Personal Information Act (POPIA).`,
  alternates: { canonical: "/privacy-policy" },
  openGraph: {
    title: `Privacy Policy | ${site.name}`,
    url: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  const { contact, privacy } = site;
  return (
    <article className="wrap pb-24 pt-36 sm:pb-32 sm:pt-44">
      <p className="text-sm font-bold uppercase tracking-[0.16em] text-gold-bright">Last updated {privacy.lastUpdated}</p>
      <h1 className="display mt-4 text-[clamp(3rem,8vw,6.5rem)] text-bone">Privacy Policy</h1>

      <div className="mt-12 max-w-3xl space-y-10 text-lg leading-relaxed text-bone/90 [&_h2]:display [&_h2]:text-3xl [&_h2]:text-bone [&_h2]:sm:text-4xl [&_p]:mt-4 [&_p]:text-muted [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_ul]:text-muted [&_a]:text-gold-bright [&_a]:underline [&_a]:underline-offset-4">
        <section>
          <p>
            {site.name} respects your privacy. This policy explains, in plain language, what personal information we
            collect, why we collect it and how we protect it, in line with the Protection of Personal Information Act 4
            of 2013 (POPIA).
          </p>
        </section>

        <section>
          <h2>What we collect</h2>
          <p>This website does not have accounts, logins or a database. We only receive personal information when you choose to contact us, for example:</p>
          <ul>
            <li>your name, phone number and message when you call, WhatsApp or email us;</li>
            <li>the details and documents you give us so that we can help with a licence, competency, estate firearm or training application.</li>
          </ul>
          <p>
            The contact form on this website does not send or store anything itself. It simply opens WhatsApp with your
            message filled in, and you decide whether to send it.
          </p>
        </section>

        <section>
          <h2>Why we use it</h2>
          <ul>
            <li>to reply to you and give you the help you asked for;</li>
            <li>to prepare and follow up on applications you have asked us to help with;</li>
            <li>to meet our legal obligations.</li>
          </ul>
          <p>We do not sell your personal information, and we do not use it for marketing without your permission.</p>
        </section>

        <section>
          <h2>Who we share it with</h2>
          <p>
            We only share your information when it is needed to do the work you asked for (for example with the South
            African Police Service for a firearm application), or when the law requires it.
          </p>
        </section>

        <section>
          <h2>Cookies and tracking</h2>
          <p>
            This website does not use advertising cookies or tracking tools. Links to WhatsApp, Google Maps and other
            websites are covered by those companies&apos; own privacy policies.
          </p>
        </section>

        <section>
          <h2>How we protect it</h2>
          <p>
            We take reasonable steps to keep your information safe and only keep it for as long as we need it for the
            purpose it was collected, or as long as the law requires.
          </p>
        </section>

        <section>
          <h2>Your rights under POPIA</h2>
          <p>You may ask us at any time to:</p>
          <ul>
            <li>tell you what personal information we hold about you;</li>
            <li>correct or update your information;</li>
            <li>delete your information, where the law allows;</li>
            <li>stop using your information for a particular purpose.</li>
          </ul>
          <p>
            If you are unhappy with how we handle your information, you may complain to the Information Regulator of
            South Africa at{" "}
            <a href="https://inforegulator.org.za" target="_blank" rel="noopener noreferrer">
              inforegulator.org.za
            </a>
            .
          </p>
        </section>

        <section>
          <h2>Contact us</h2>
          <p>
            {privacy.informationOfficer ? `Information Officer: ${privacy.informationOfficer}. ` : ""}
            Email <a href={`mailto:${contact.email}`}>{contact.email}</a>, call{" "}
            <a href={contact.phoneLink}>{contact.phoneDisplay}</a> or visit us at {contact.street}, {contact.area} (
            {contact.landmark}).
          </p>
        </section>
      </div>
    </article>
  );
}
