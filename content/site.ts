/**
 * ALL business text, contact details and brand colours live in this file.
 * Change something here and it updates everywhere on the website.
 *
 * Everything below was taken from the current sonofagun.co.za website.
 * Lines marked TODO need the owner to confirm or fill in.
 */

export const site = {
  name: "Son Of A Gun",
  tagline: "Firearm licensing and renewals",
  url: "https://sonofagun.co.za",
  description:
    "Firearm licence applications, renewals, competency certificates, estate firearms and proficiency training in Krugersdorp, opposite Krugersdorp SAPS. Call or WhatsApp 084 455 6693.",

  /** Brand colours (taken from the logo and current website). */
  colours: {
    gold: "#C47E01", // main brand gold from the logo
    goldBright: "#E3A12F", // lighter gold, used for small text on dark backgrounds
    ink: "#141414", // page background
    charcoal: "#1E1E1E",
    surface: "#262626",
    line: "#3A3A3A",
    bone: "#EFEBE5", // main text colour
    muted: "#B8B2A9", // softer text colour
  },

  contact: {
    phoneDisplay: "084 455 6693",
    phoneLink: "tel:+27844556693",
    /** WhatsApp number in international format, no + and no leading 0. */
    whatsappNumber: "27844556693",
    email: "info@sonofagun.co.za",
    street: "111 Commissioner Street",
    area: "Krugersdorp CBD",
    landmark: "Opposite Krugersdorp SAPS",
    mapsLink: "https://maps.app.goo.gl/ZpSkDaugTig4Q2ii7",
    /** TODO: add your opening hours, e.g. "Mon–Fri 08:00–16:30". Leave empty to hide. */
    hours: "",
  },

  hero: {
    eyebrow: "Krugersdorp · Opposite Krugersdorp SAPS",
    titleLines: ["Firearm licences", "and renewals,", "sorted."],
    lead: "New licences, renewals, competency applications, estate firearms and proficiency training. Call or WhatsApp us and we'll help you through the legal side.",
    tags: ["Licence applications", "Competency", "Estate firearms", "Training"],
  },

  situations: {
    heading: "Which one sounds like you?",
    intro: "Most people come to us for one of these four reasons.",
    items: [
      {
        id: "estate",
        title: "Inherited a firearm?",
        text: "Count on us to navigate the legal aspects of estate firearms.",
        image: "", // shown as a gold card, no photo
      },
      {
        id: "acquire",
        title: "Want to acquire more firearms?",
        text: "Get your applications in to be ready for the hunting season.",
        image: "/images/hero-hunting.webp",
      },
      {
        id: "training",
        title: "Need firearm training?",
        text: "Let us help you get the right training.",
        image: "/images/training.webp",
      },
      {
        id: "renewal",
        title: "Did you check your licence expiry?",
        text: "We can assist with renewals of expired licences.",
        image: "/images/licence-expiry.webp",
      },
    ],
  },

  services: {
    heading: "Services",
    intro: "Everything you need to own a firearm legally, handled from one office in Krugersdorp.",
    items: [
      {
        title: "Licence applications",
        text: "Help with new firearm licence applications and with renewals.",
        points: ["New applications", "Renewals"],
      },
      {
        title: "Competency applications",
        text: "Help with new competency certificate applications and with renewals.",
        points: ["New applications", "Renewals"],
      },
      {
        title: "Estate firearms",
        text: "We have experience dealing with all the legal aspects of estate firearms.",
        points: [],
      },
      {
        title: "Firearm proficiency training",
        text: "We'll help you get up to scratch and assist you to complete your required training.",
        points: [],
      },
    ],
  },

  partner: {
    name: "Alec Fourie Attorneys",
    url: "https://alecfourieattorneys.co.za",
    text: "For any other legal issues and services, visit Alec Fourie Attorneys.",
  },

  /** TODO: confirm these three steps match how you work with clients. */
  steps: {
    heading: "How to get started",
    items: [
      { title: "Tell us what you need", text: "Call or WhatsApp 084 455 6693 and tell us your situation." },
      { title: "Visit our office", text: "Find us at 111 Commissioner Street, opposite Krugersdorp SAPS." },
      { title: "We help you get it done", text: "We guide you through the forms, requirements and next steps." },
    ],
  },

  contactSection: {
    heading: "Get in touch",
    intro: "Call, WhatsApp or email us, or send a quick WhatsApp message using the form.",
    formTopics: [
      "New licence application",
      "Licence renewal",
      "Competency application",
      "Estate firearm",
      "Proficiency training",
      "Something else",
    ],
  },

  privacy: {
    /** TODO: name of the person responsible for personal information (Information Officer under POPIA). */
    informationOfficer: "",
    lastUpdated: "1 December 2026",
  },
} as const;

export const whatsappLink = (message?: string) =>
  `https://wa.me/${site.contact.whatsappNumber}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
