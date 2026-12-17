import { Phone } from "lucide-react";
import { agencyWhatsApp, telLink } from "@/lib/whatsapp";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

/** Sticky bottom bar on phones: Call Now | WhatsApp. */
export default function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/90 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl md:hidden">
      <div className="grid grid-cols-2 gap-2.5">
        <a
          href={telLink()}
          className="flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-navy text-[15px] font-semibold text-white active:scale-[0.98]"
        >
          <Phone className="size-[18px]" /> Call Now
        </a>
        <a
          href={agencyWhatsApp()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-whatsapp text-[15px] font-semibold text-white active:scale-[0.98]"
        >
          <WhatsAppIcon className="size-5" /> WhatsApp
        </a>
      </div>
    </div>
  );
}
