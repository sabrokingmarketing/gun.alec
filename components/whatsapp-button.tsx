import { whatsappLink } from "@/content/site";
import { WhatsAppIcon } from "./icons";

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappLink("Hi Son Of A Gun, I'd like some help with ")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-50 grid size-14 place-items-center rounded-full bg-[#25D366] text-[#0b3d1f] shadow-[0_10px_30px_-8px_rgb(0_0_0/0.6)] transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:scale-105 active:scale-95 sm:bottom-7 sm:right-7 sm:size-16"
    >
      <WhatsAppIcon className="size-7 sm:size-8" />
    </a>
  );
}
