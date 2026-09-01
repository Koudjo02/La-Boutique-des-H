"use client";
import { Carousel, useCarouselContext } from "@ark-ui/react/carousel";
import { PlayIcon, PauseIcon, ChevronLeft, ChevronRight } from "lucide-react";

const MY_COLLECTION_IMAGES = [
  { url: "/image/pull.jpg", title: "Polo Homme" },
  { url: "/image/ss.jpg", title: "Surchemise Beige" },
  { url: "/image/patek.jpg", title: "Patek Philippe" },
  {url:"/image/sac02.jpg", title:"Saccoche Hermes"},
  { url:"/image/sh01.jpg",title:"Chaussure Hommes"},
    { url:"/image/crav.jpg",title:"Cravates Hommes"},
    { url:"/image/sac01.jpg",title:"Sac Louis Vuitton"},
    { url:"/image/cartier.jpg",title:"Bracelet Cartier"},
    { url:"/image/chrome.jpg",title:"Ceinture Chrome"},
    { url:"/image/chaine.jpg",title:" Chaine chrome"},
    { url:"/image/zoom.jpg",title:" Lunette Cartier"},
    { url:"/image/bague.jpg",title:" Bagues"}

];

function AutoplayButton() {
const carousel = useCarouselContext();

  return (
    <Carousel.AutoplayTrigger className="p-2 bg-white/20 hover:bg-white/40 backdrop-blur-md text-white rounded-full transition-all active:scale-95 cursor-pointer">
      {carousel.isPlaying ? (
        <PauseIcon className="w-4 h-4" />
      ) : (
        <PlayIcon className="w-4 h-4" />
      )}
    </Carousel.AutoplayTrigger>
  );
}

export default function CarouselWithAutoplay() {
  return (
    <Carousel.Root
      defaultPage={0}
      slideCount={MY_COLLECTION_IMAGES.length}
      autoplay={{ delay: 3500 }}
      className="w-full max-w-2xl mx-auto"
    >
      <div className="relative group overflow-hidden rounded-2xl shadow-lg border border-neutral-100">
        <Carousel.ItemGroup className="w-full">
          {MY_COLLECTION_IMAGES.map((item, index) => (
            <Carousel.Item key={index} index={index}>
              <div className="relative aspect-[4/5] sm:aspect-[16/10] w-full bg-neutral-100">
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent p-4 sm:p-6 flex justify-between items-end">
                  <span className="text-white text-xs sm:text-sm font-light tracking-widest uppercase bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
                    {item.title}
                  </span>

                  {/* Bouton avec état réactif garanti */}
                  <AutoplayButton />
                </div>
              </div>
            </Carousel.Item>
          ))}
        </Carousel.ItemGroup>

        <Carousel.Control className="hidden sm:flex">
          <Carousel.PrevTrigger className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 hover:bg-white text-neutral-800 shadow-md backdrop-blur-sm transition-all active:scale-90 opacity-0 group-hover:opacity-100">
            <ChevronLeft className="w-5 h-5" />
          </Carousel.PrevTrigger>
          <Carousel.NextTrigger className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 hover:bg-white text-neutral-800 shadow-md backdrop-blur-sm transition-all active:scale-90 opacity-0 group-hover:opacity-100">
            <ChevronRight className="w-5 h-5" />
          </Carousel.NextTrigger>
        </Carousel.Control>
      </div>

      <Carousel.IndicatorGroup className="flex justify-center items-center mt-4 gap-1.5">
        {MY_COLLECTION_IMAGES.map((_, index) => (
          <Carousel.Indicator
            key={index}
            index={index}
            className="w-2 h-2 rounded-full bg-neutral-300 data-current:w-6 data-current:bg-[#C5A059] transition-all duration-300 cursor-pointer"
          />
        ))}
      </Carousel.IndicatorGroup>
    </Carousel.Root>
  );
}