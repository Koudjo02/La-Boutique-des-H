export default function PromoSection() {
  return (
    <article className="max-w-4xl mx-auto p-8 bg-white rounded-2xl shadow-sm border border-neutral-100 text-neutral-700 leading-relaxed text-base">
      
        {/* GRAND TITRE DE LA SECTION */}
      <div className="text-center mb-10">
        <p className="text-xs uppercase tracking-[0.25em] text-[#C5A059] font-medium mb-2">
          Offre Spéciale Saisonnière
        </p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-neutral-900 font-normal leading-tight">
          L'Élégance à Tarif Privilégié
        </h2>
        <div className="w-12 h-[2px] bg-[#C5A059] mx-auto mt-4" />
      </div>

      {/* Conteneur d'image avec Badge à droite */}
      <div className="relative float-right ml-6 mb-4 w-full sm:w-1/2 md:w-[380px]">
        <img
          src="/image/p3.jpg" // Remplace par ton image promotionnelle
          alt="Offre Spéciale"
          className="w-full h-[480px] object-cover rounded-xl shadow-md"
        />
        {/* Badge Privilège */}
        <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-md text-[#C5A059] text-xs font-semibold px-3 py-2 rounded-full border border-[#C5A059]/30 tracking-widest uppercase shadow-lg">
          -20% Privilège
        </div>
      </div>

      {/* Texte de réduction */}
      <p className="text-xs uppercase tracking-[0.25em] text-[#C5A059] font-medium mb-1">
        Offre Exclusive
      </p>
      
      <h3 className="text-2xl font-serif text-neutral-900 font-normal mb-4">
        L'Élégance Accessible
      </h3>

      <p className="mb-4">
        Pour célébrer le lancement de notre nouvelle capsule saisonnière, bénéficiez d'une attention particulière sur une sélection de pièces emblématiques. C'est l'occasion idéale d'enrichir votre vestiaire de pièces d'exception.
      </p>

      <p className="mb-4">
        Profitez dès aujourd'hui d'une réduction exclusive de <strong className="text-neutral-900 font-semibold">-20%</strong> sur l'ensemble de nos surchemises et mailles. Une opportunité rare de faire l'expérience d'une confection haut de gamme à un tarif privilégié.
      </p>

      <p className="mb-6">
        Chaque commande est préparée avec soin dans notre atelier et livrée dans son coffret signature. Offre valable pour une durée limitée.
      </p>

      <div>
        <a
          href="/"
          className="inline-block px-6 py-3 bg-neutral-900 text-white text-xs uppercase tracking-widest font-medium rounded-lg hover:bg-[#C5A059] transition-colors shadow-sm"
        >
          Profiter de l'offre
        </a>
      </div>

      <div className="clear-both" />
    </article>
  );
}
