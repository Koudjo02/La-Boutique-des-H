import FadeIn from "@/components/ui/Scroll Reveal";

// Icône X (Twitter)
function XIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="w-full bg-white border-t border-neutral-100 pt-16 pb-12">
      <FadeIn direction="up" className="max-w-6xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          
          {/* Colonne 1 : Brand & Présentation (5 cols) */}
          <div className="md:col-span-5 space-y-6">
            <div className="flex items-center gap-2.5">
              <span className="text-xl font-serif font-bold tracking-tight text-neutral-900">
                Boutique des H<span className="text-[#C5A059]">.</span>
              </span>
            </div>

            <p className="text-neutral-500 text-sm max-w-sm leading-relaxed">
              Maison de confection spécialisée dans l'habillement masculin haut de gamme. L'alliance subtile de coupes contemporaines, de mailles de qualité et de surchemises intemporelles.
            </p>

            {/* Réseaux Sociaux */}
            
          </div>

          {/* Colonne 2 : Collections (2 cols) */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-sm font-semibold text-neutral-900 tracking-tight uppercase text-xs">
              Collections
            </h4>
            <ul className="space-y-3 text-sm text-neutral-500">
              <li><a href="#" className="hover:text-neutral-900 transition-colors">Surchemises</a></li>
              <li><a href="#" className="hover:text-neutral-900 transition-colors">Pulls & Mailles</a></li>
              <li><a href="#" className="hover:text-neutral-900 transition-colors">Polos Homme</a></li>
              <li><a href="#" className="hover:text-neutral-900 transition-colors">Nouveautés</a></li>
              <li><a href="#" className="hover:text-neutral-900 transition-colors">Ventes Privées</a></li>
            </ul>
          </div>

          {/* Colonne 3 : Service Client & Informations (2 cols) */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-sm font-semibold text-neutral-900 tracking-tight uppercase text-xs">
              Service Client
            </h4>
            <ul className="space-y-3 text-sm text-neutral-500">
              <li><a href="#" className="hover:text-neutral-900 transition-colors">Guide des tailles</a></li>
              <li><a href="#" className="hover:text-neutral-900 transition-colors">Conditions Générales</a></li>
              <li><a href="#" className="hover:text-neutral-900 transition-colors">Mentions Légales</a></li>
            </ul>
          </div>

          {/* Colonne 4 : Contact & Boutique (3 cols) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-sm font-semibold text-neutral-900 tracking-tight uppercase text-xs">
              Contact & Boutique
            </h4>
            <div className="space-y-3 text-sm text-neutral-500 leading-relaxed">
              <p> 25 Nelson St, Toronto, Canada</p>
              <p>samuel.adzogble@epitech.eu</p>
            </div>
          </div>

        </div>

        {/* Bas de page avec Copyright */}
        <div className="mt-12 pt-6 border-t border-neutral-100 flex flex-col sm:flex-row justify-between items-center text-xs text-neutral-400 gap-4">
          <p>© {new Date().getFullYear()} Ma Boutique. Tous droits réservés.</p>
        </div>
      </FadeIn>
    </footer>
  );
}