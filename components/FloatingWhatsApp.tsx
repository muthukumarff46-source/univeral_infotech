"use client";

import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

export default function FloatingWhatsApp() {
  const url = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    siteConfig.contact.whatsappMessage
  )}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Universal Infotech on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-sky/50 bg-blue-gradient px-4 py-3 text-sm font-semibold text-white shadow-glow transition-all duration-300 hover:-translate-y-1 hover:bg-blue-gradient-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky focus-visible:ring-offset-2"
    >
      <MessageCircle className="h-5 w-5 shrink-0" />
      <span className="hidden sm:inline font-heading">WhatsApp Us</span>
    </a>
  );
}
