import { WhatsAppIcon } from "@/components/BrandIcons";
import { profile } from "@/data/profile";
import { buildWhatsAppUrl } from "@/lib/contact-links";

export function WhatsAppFloat() {
  return (
    <aside
      aria-label="Quick contact"
      className="group fixed bottom-5 right-5 z-40 sm:bottom-6 sm:right-6"
    >
      <span
        aria-hidden="true"
        className="animate-pulse-ring absolute inset-0 rounded-full bg-[#25D366]/55"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-full top-1/2 mr-3 hidden -translate-y-1/2 whitespace-nowrap rounded-full bg-navy px-3.5 py-2 font-display text-xs font-semibold text-white opacity-0 shadow-lg ring-1 ring-white/15 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100 sm:block"
      >
        Chat on WhatsApp
      </span>
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with Dr. Nitin K. Khedkar on WhatsApp at ${profile.contact.phoneDisplay} (opens in a new tab)`}
        title="Chat on WhatsApp — message pre-filled"
        className="relative inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_18px_38px_-12px_rgba(18,140,74,0.85)] ring-1 ring-black/5 transition-transform duration-200 hover:-translate-y-0.5 hover:scale-105 hover:bg-[#20bd5a] active:scale-95"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </aside>
  );
}
