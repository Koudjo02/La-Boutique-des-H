"use client";

import { MessageCircle } from "lucide-react";

interface WhatsAppButtonProps {
  phoneNumber?: string; // Format international sans le + (ex: 2250700000000)
  message?: string;
}

export default function WhatsAppButton({
  phoneNumber = "2250544549585", // Ton numéro WhatsApp ici
  message = "Bonjour, je souhaite avoir plus d'informations sur vos surchemises.",
}: WhatsAppButtonProps) {
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter sur WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white p-3.5 sm:px-4 sm:py-3 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 group"
    >
      {/* Icône WhatsApp */}
      <MessageCircle className="w-6 h-6 fill-white text-[#25D366]" />

      {/* Texte masqué sur mobile, visible sur desktop */}
      <span className="hidden sm:inline text-xs font-medium tracking-wide pr-1">
        Besoin d'aide ?
      </span>

      {/* Animation d'onde pulsante */}
      <span className="absolute -inset-1 rounded-full bg-[#25D366] opacity-30 animate-ping -z-10" />
    </a>
  );
}