"use client";

import { motion } from "framer-motion";

export default function ContactSection() {
  const contactDetails = [
    {
      title: "Téléphone",
      value: "+225 05 65 56 87 33",
      href: "tel:+2250565568733",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.826-1.07-5.048-3.292-6.118-6.118l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
        </svg>
      ),
    },
    {
      title: "Email",
      value: "samuel.adzogble@epitech.eu",
      href: "mailto:contact@laboutiquedesh.ci",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
        </svg>
      ),
    },
    {
      title: "Showroom",
      value: "25 Nelson St, Toronto, Canada",
      subtext: "Ouvert du Lun. au Sam. (09h - 19h)",
      href: "#map",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
        </svg>
      ),
    },
    {
      title: "WhatsApp Service Client",
      value: "+225 07 65 56 87 33",
      subtext: "Réponse rapide en -15 min",
      href: "https://wa.me/2250565568733",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a.598.598 0 0 1-.742-.71 4.76 4.76 0 0 0 .852-2.152C4.22 16.593 3 14.41 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z" />
        </svg>
      ),
    },
  ];

  const socialLinks = [
    { label: "TikTok", href: "https://tiktok.com/@svmx_02" },
  ];

  return (
    <section className="max-w-5xl mx-auto px-4 py-12">
      {/* En-tête */}
      <div className="text-center mb-10">
        <p className="text-xs uppercase tracking-[0.3em] text-[#C5A059] font-medium mb-2">
          Service Client & Conciergerie
        </p>
        <h2 className="font-serif italic text-3xl sm:text-4xl text-neutral-900 mb-3">
          Contactez-nous
        </h2>
        <p className="text-sm text-neutral-500 max-w-md mx-auto">
          Une question sur nos surchemises, une commande sur-mesure ou une livraison ? Notre équipe vous accompagne.
        </p>
      </div>

      {/* Grille de cartes 2x2 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        {contactDetails.map((item, index) => (
          <motion.a
            key={item.title}
            href={item.href}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.4 }}
            className="group p-5 bg-white rounded-2xl border border-neutral-200/80 shadow-xs hover:shadow-md hover:border-[#C5A059]/50 transition-all duration-300 flex items-start gap-4"
          >
            {/* Icône avec badge doré au survol */}
            <div className="p-3 rounded-xl bg-neutral-50 text-neutral-800 group-hover:bg-[#C5A059] group-hover:text-white transition-colors duration-300 shrink-0 border border-neutral-100">
              {item.icon}
            </div>

            {/* Contenu textuel */}
            <div className="flex flex-col min-w-0">
              <span className="text-xs font-medium text-neutral-400 group-hover:text-[#C5A059] transition-colors">
                {item.title}
              </span>
              <span className="text-sm font-semibold text-neutral-900 truncate mt-0.5">
                {item.value}
              </span>
              {item.subtext && (
                <span className="text-[11px] text-neutral-500 mt-1">
                  {item.subtext}
                </span>
              )}
            </div>
          </motion.a>
        ))}
      </div>

      {/* Badges Réseaux Sociaux */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        {socialLinks.map((social) => (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-neutral-100/80 hover:bg-neutral-900 hover:text-white text-neutral-700 text-xs font-medium rounded-full border border-neutral-200/60 transition-all duration-200"
          >
            {social.label}
          </a>
        ))}
      </div>
    </section>
  );
}
