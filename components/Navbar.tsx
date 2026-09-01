"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { RandomLetterSwap } from "@/components/ui/random-letter-swap";

export default function Navbar() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const navLinks = [
    { path: "/hommes", label: "Hommes" },
    { path: "/femmes", label: "Femmes" },
    { path: "/collections", label: "Collections" },
    { path: "/sales", label: "Sales" },
  ];

  return (
    <header className="border-b border-neutral-100 bg-white/95 backdrop-blur-md sticky top-0 z-50 w-full">
      {/* Bandeau supérieur */}
      <div className="bg-neutral-900 text-white text-center py-2 px-3 text-[11px] sm:text-xs font-light tracking-wider uppercase truncate">
        Livraison gratuite à Abidjan dès 50.000 FCFA
      </div>

      {/* Barre principale */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-2">
        
        {/* BOUTON BURGER (Mobile uniquement) */}
        <button
          type="button"
          onClick={() => {
            setIsMenuOpen(!isMenuOpen);
            if (isSearchOpen) setIsSearchOpen(false);
          }}
          className="md:hidden p-1 text-neutral-800 hover:text-[#C5A059] transition-colors shrink-0"
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
            {isMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            )}
          </svg>
        </button>

        {/* LOGO RESPONSIVE */}
        <Link href="/" className="flex items-center gap-2 sm:gap-3 group py-1 shrink-0 max-w-[60%] sm:max-w-none">
          <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-neutral-900 flex items-center justify-center font-serif text-[#C5A059] text-base sm:text-xl font-bold border border-[#C5A059]/40 shadow-sm group-hover:scale-105 transition-transform duration-300 shrink-0">
            H
          </span>

          <div className="flex flex-col min-w-0">
            <span className="font-serif text-base sm:text-2xl md:text-3xl font-normal tracking-tight text-neutral-900 leading-none truncate group-hover:text-neutral-700 transition-colors">
              LA BOUTIQUE DES H<span className="text-[#C5A059] font-sans">.</span>
            </span>
            <span className="text-[8px] sm:text-[9px] uppercase tracking-[0.2em] sm:tracking-[0.3em] text-[#C5A059] font-medium mt-0.5 sm:mt-1 truncate">
              Maison de Confection
            </span>
          </div>
        </Link>

        {/* LIENS NAV (Bureau uniquement) */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium text-neutral-800">
          {navLinks.map((item) => (
            <motion.div initial="initial" whileHover="hover" key={item.path} className="group py-2">
              <Link href={item.path}>
                <RandomLetterSwap label={item.label} />
              </Link>
            </motion.div>
          ))}
        </nav>

        {/* BLOC DROIT (Contact + Recherche + Icônes) */}
        <div className="flex items-center gap-2 sm:gap-4 text-sm text-neutral-800 shrink-0">
          <motion.div initial="initial" whileHover="hover" className="hidden lg:block group py-2">
            <Link href="/contact">
              <RandomLetterSwap label="Contact" />
            </Link>
          </motion.div>

          <div className="hidden lg:block h-4 w-[1px] bg-neutral-200 mx-1" />

          {/* Recherche & Icônes */}
          <div className="flex items-center gap-2 sm:gap-4">
            
            {/* Champ de recherche Inline (Écrans SM et +) */}
            <div className="hidden sm:flex items-center border-b border-neutral-400 transition-all duration-300 ease-in-out overflow-hidden"
                 style={{ width: isSearchOpen ? '11rem' : '0rem', opacity: isSearchOpen ? 1 : 0 }}>
              <input
                type="text"
                placeholder="Rechercher..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent text-xs py-1 px-1 text-neutral-800 focus:outline-none placeholder:text-neutral-400"
              />
            </div>

            {/* Bouton Toggle Recherche */}
            <button
              type="button"
              onClick={() => {
                setIsSearchOpen(!isSearchOpen);
                if (isMenuOpen) setIsMenuOpen(false);
              }}
              className="p-1 text-neutral-800 hover:text-[#C5A059] transition-all duration-200 hover:scale-110 active:scale-95"
              aria-label="Rechercher"
            >
              {isSearchOpen ? (
                <svg className="w-5 h-5 transition-transform duration-200 hover:rotate-90" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-5 h-5 transition-transform duration-200 hover:-rotate-12" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                </svg>
              )}
            </button>

            {/* Profil */}
            <Link href="/profile" className="hover:text-[#C5A059] transition-all duration-200 hover:scale-110 p-1" aria-label="Profil">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
              </svg>
            </Link>

            {/* Panier */}
            <Link href="/cart" className="relative hover:text-[#C5A059] transition-all duration-200 hover:scale-110 p-1" aria-label="Panier">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
              </svg>
            </Link>
          </div>
        </div>
      </div>

      {/* PANNEAU DE RECHERCHE MOBILE (Toggle Overlay) */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="sm:hidden bg-white border-t border-neutral-100 px-4 py-3 shadow-md"
          >
            <div className="flex items-center gap-2 bg-neutral-50 rounded-lg px-3 py-2 border border-neutral-200 focus-within:border-[#C5A059] transition-colors">
              <svg className="w-4 h-4 text-neutral-400 shrink-0" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
              </svg>
              <input
                type="text"
                autoFocus
                placeholder="Rechercher une surchemise, collection..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent text-xs text-neutral-900 focus:outline-none placeholder:text-neutral-400"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="text-neutral-400 hover:text-neutral-600 text-xs"
                >
                  Effacer
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MENU DÉROULANT MOBILE */}
      {isMenuOpen && (
        <nav className="md:hidden bg-white border-t border-neutral-100 px-6 py-6 flex flex-col gap-4 text-sm font-medium text-neutral-800 shadow-lg animate-in slide-in-from-top-2">
          {navLinks.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              onClick={() => setIsMenuOpen(false)}
              className="hover:text-[#C5A059] transition-colors py-1 text-base font-serif"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setIsMenuOpen(false)}
            className="hover:text-[#C5A059] transition-colors pt-3 border-t border-neutral-100 text-sm"
          >
            Contact
          </Link>
        </nav>
      )}
    </header>
  );
}