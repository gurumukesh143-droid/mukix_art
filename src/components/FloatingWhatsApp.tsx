import React from 'react';
import { MessageCircle } from 'lucide-react';
import { formatWhatsAppUrl } from '../lib/validation';

interface FloatingWhatsAppProps {
  whatsappNumber: string;
  brandName: string;
}

export function FloatingWhatsApp({
  whatsappNumber,
  brandName,
}: FloatingWhatsAppProps): React.ReactElement {
  const url = formatWhatsAppUrl(
    whatsappNumber,
    `Hello ${brandName}, I saw your website and would like to inquire about custom art or wall painting.`,
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with MUKIX_ART on WhatsApp"
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2.5 h-12 px-4 sm:px-5 bg-[#141311] text-[#FAF9F6] border border-[#A6813B]/60 shadow-lg hover:bg-[#A6813B] hover:border-[#A6813B] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A6813B]"
    >
      <MessageCircle className="w-5 h-5 shrink-0" strokeWidth={1.75} />
      <span className="hidden sm:inline text-xs font-medium tracking-[0.1em] uppercase whitespace-nowrap">
        WhatsApp
      </span>
    </a>
  );
}
