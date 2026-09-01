import Link from "next/link";
import EditorialSection from "@/components/EditorialSection";
import CarouselWithAutoplay from "@/components/ui/carousel-demo";
import PromoSection from "@/components/PromoSection";
import FadeIn from "@/components/ui/Scroll Reveal";
import Footer from "@/components/Footer";
import Commentaires from "@/components/Commentaires";
import MapWrapper from "@/components/MapWrapper";

export default function Home() {
  return (
    <main className="w-full min-h-screen bg-neutral-50">
      
      {/* SECTION HERO (Bannière avec image de fond) */}
      <section className="relative w-full min-h-[100dvh] bg-cover bg-center bg-no-repeat bg-[url('/image/02.jpg')] flex flex-col items-center justify-center text-center px-4 py-12">
        {/* Voile sombre */}
        <div className="absolute inset-0 bg-black/40" />

        {/* Contenu superposé */}
        <div className="relative z-10 w-full max-w-3xl flex flex-col items-center gap-4 sm:gap-6 text-white">
          
          {/* Sur-titre */}
          <p className="text-[10px] sm:text-xs uppercase tracking-[0.25em] sm:tracking-[0.3em] font-light text-gray-200">
            Nouvelle Saison 2026
          </p>

          {/* Titre principal */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif font-light leading-tight">
            L’Élégance avec<br className="hidden sm:inline" /> les surchemises
          </h1>

          {/* Paragraphe descriptif */}
          <p className="text-xs sm:text-sm md:text-base text-gray-200 max-w-md sm:max-w-xl font-light leading-relaxed px-2">
            Découvrez une collection exclusive alliant artisanat traditionnel et silhouettes contemporaines.
          </p>

          {/* Boutons d'action */}
          <div className="mt-2">
            <Link
              href="/collections"
              className="inline-block px-6 py-3 bg-white text-black text-xs sm:text-sm font-medium tracking-wider uppercase transition-transform active:scale-95 [@media(hover:hover)]:hover:bg-[#C5A059] [@media(hover:hover)]:hover:text-white"
            >
              Découvrir la collection
            </Link>
          </div>

        </div>
      </section>

      {/* SECTION CONTENU (Image flottante et texte) */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <FadeIn direction="up">
        <EditorialSection />
        </FadeIn>
      </section>

      {/* SECTION CARROUSEL : NOTRE COLLECTION */}
      {/* SECTION CARROUSEL */}
<section className="py-12 px-4 max-w-5xl mx-auto w-full">
  <FadeIn direction="up" delay={0.1}>
  <div className="text-center mb-8">
    <p className="text-xs uppercase tracking-[0.25em] text-[#C5A059] font-medium mb-2">
      Découvrez nos pièces
    </p>
    <h2 className="text-3xl sm:text-4xl font-serif text-neutral-900 font-normal">
      Notre Collection
    </h2>
    <div className="w-12 h-[2px] bg-[#C5A059] mx-auto mt-3" />
  </div>

  <CarouselWithAutoplay />
  </FadeIn>
</section>

    {/* 3. SECTION PROMO (Image à droite après le carrousel) */}
      <section className="pb-12 px-4">
        <FadeIn direction="up">
        <PromoSection />
        </FadeIn>
      </section>

      <section className="pb-12 px-4">
        <FadeIn direction="up">
      <Commentaires />
      </FadeIn>
      </section>


    {/* SECTION CARTE TOTALEMENT RESPONSIVE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <p className="text-xs uppercase tracking-[0.3em] text-[#C5A059] font-medium mb-2">
            Localisation
          </p>
          <h2 className="font-serif italic text-2xl sm:text-4xl text-neutral-900">
            Notre Showroom & Zone de Livraison
          </h2>
        </div>

        <MapWrapper />
      </section>

    <Footer />
    </main>
  );
}