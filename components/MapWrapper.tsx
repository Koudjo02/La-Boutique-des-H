"use client";

import dynamic from "next/dynamic";

// Skeleton Loader personnalisé pour la carte
function MapSkeleton() {
  return (
    <div className="relative w-full h-[500px] bg-neutral-200/60 animate-pulse rounded-2xl overflow-hidden border border-neutral-300">
      
      {/* Skeleton de la barre de recherche (Haut-Gauche) */}
      <div className="absolute top-4 left-4 sm:left-14 z-10 flex items-center gap-2 bg-white/80 p-2 rounded-lg shadow-sm w-56 sm:w-72 border border-neutral-200">
        <div className="h-4 bg-neutral-300 rounded w-full" />
        <div className="h-7 w-8 bg-neutral-300 rounded-md shrink-0" />
      </div>

      {/* Skeleton des boutons de vue (Haut-Droite) */}
      <div className="absolute top-4 right-4 z-10 flex gap-2">
        <div className="h-8 w-20 bg-white/80 rounded-md border border-neutral-200" />
      </div>

      {/* Skeleton du bouton de zoom (Gauche) */}
      <div className="absolute top-16 left-4 z-10 flex flex-col gap-1">
        <div className="h-7 w-7 bg-white/80 rounded-md border border-neutral-200" />
        <div className="h-7 w-7 bg-white/80 rounded-md border border-neutral-200" />
      </div>

      {/* Pin de carte central fictif */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2">
        <div className="w-8 h-8 bg-neutral-400/50 rounded-full animate-bounce" />
        <div className="h-3 w-16 bg-neutral-300 rounded-full" />
      </div>

      {/* Skeleton du bouton Me localiser (Bas-Droite) */}
      <div className="absolute bottom-4 right-4 z-10">
        <div className="h-8 w-28 bg-white/80 rounded-md border border-neutral-200" />
      </div>
    </div>
  );
}

const MapWithNoSSR = dynamic(() => import("@/components/Map"), {
  ssr: false,
  loading: () => <MapSkeleton />,
});

export default function MapWrapper() {
  return <MapWithNoSSR />;
}