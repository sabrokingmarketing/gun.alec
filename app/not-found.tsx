import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Page not found",
  description: `This page could not be found on the ${site.name} website.`,
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[80svh] flex-col items-start justify-center pt-28">
      <p className="text-sm font-bold uppercase tracking-[0.16em] text-gold-bright">Error 404</p>
      <h1 className="display mt-4 text-[clamp(3rem,9vw,7rem)] text-bone">Page not found</h1>
      <p className="mt-5 max-w-md text-lg text-muted">The page you are looking for has moved or does not exist.</p>
      <Link href="/" className="btn btn-gold mt-9">Back to the home page</Link>
    </section>
  );
}
