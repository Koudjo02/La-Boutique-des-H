import { Star } from "lucide-react";

interface Testimonial {
  id: number;
  rating: number;
  comment: string;
  author: string;
  location: string;
  highlight: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    rating: 5,
    highlight: "Une coupe et un tissu irréprochables",
    comment:
      "J'ai commandé deux surchemises en laine peignée pour mes rendez-vous d'affaires. Le tombé est impeccable et le tissu ne se froisse pas malgré le climat d'Abidjan. La qualité surpasse largement de grandes marques internationales.",
    author: "KOUASSI A.",
    location: "COCODY AMBASSADES",
  },
  {
    id: 2,
    rating: 5,
    highlight: "Livré en 3 heures chrono !",
    comment:
      "Besoin d'une tenue en urgence pour une soirée à Assinie : commande passée à 11h, livrée dans son coffret signature avec cintre à 14h. Un service client d'une élégance rare et une attention aux détails impressionnante.",
    author: "JEAN-MICHEL T.",
    location: "ZONE 4",
  },
  {
    id: 3,
    rating: 5,
    highlight: "Le véritable luxe discret",
    comment:
      "Enfin une maison qui maîtrise l’art de la surchemise ! Les finitions, les boutons et le confort des matières sont remarquables. Mes collègues me demandent constamment d'où viennent mes pièces.",
    author: "FRANÇOIS-XAVIER M.",
    location: "RIVIERA GOLF",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-[#FAF7F2] py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* En-tête de section */}
        <div className="text-center mb-14">
          <p className="text-xs uppercase tracking-[0.3em] text-[#C5A059] font-medium mb-3">
            Avis Vérifiés & Expérience Client
          </p>
          <h2 className="font-serif italic text-3xl sm:text-4xl md:text-5xl text-neutral-900 font-normal">
            Ce que disent nos clients
          </h2>
          <div className="w-12 h-[2px] bg-[#C5A059] mx-auto mt-4" />
        </div>

        {/* Grille des témoignages */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="bg-white p-8 rounded-xl shadow-sm border border-neutral-100/80 flex flex-col justify-between h-full min-h-[280px] hover:shadow-md transition-shadow duration-300"
            >
              <div>
                {/* Note & Étoiles */}
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: item.rating }).map((_, index) => (
                    <Star
                      key={index}
                      className="w-4 h-4 fill-[#C5A059] text-[#C5A059]"
                    />
                  ))}
                </div>

                {/* Phrase d'accroche */}
                <h3 className="text-base font-serif font-semibold text-neutral-900 mb-3">
                  "{item.highlight}"
                </h3>

                {/* Corps du commentaire */}
                <p className="text-neutral-600 text-sm leading-relaxed mb-6 font-light italic">
                  {item.comment}
                </p>
              </div>

              {/* Auteur et Quartier */}
              <div className="pt-4 border-t border-neutral-100 flex justify-between items-center text-xs">
                <span className="tracking-widest text-neutral-900 font-semibold uppercase">
                  {item.author}
                </span>
                <span className="text-[#C5A059] font-medium tracking-wider uppercase text-[11px]">
                  {item.location}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}