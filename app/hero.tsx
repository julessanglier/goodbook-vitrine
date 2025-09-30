import { motion } from "framer-motion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Image from "next/image";

const images = [
   "./hero.jpg"
];
          
export default function Hero({ discoverClick }: { discoverClick: () => void }) {
  
  return (
    <section className="relative h-[90vh] w-full overflow-hidden">
      {/* Carrousel en arrière-plan */}
      <Carousel className="absolute inset-0 h-full w-full">
        <CarouselContent className="h-full">
          {images.map((src, i) => (
            <CarouselItem key={i} className="relative h-[90vh] w-full">
              <Image
                src={src}
                alt="Orléans"
                fill
                className="object-cover brightness-75"
                priority={i === 0}
              />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      {/* Contenu texte ferré à gauche */}
      <div className="relative z-10 flex max-w-6xl mx-auto px-6 h-full">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-xl text-white mt-auto mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-light leading-tight mb-6">
            <strong>Good Book</strong>, <br /> magazine lifestyle gratuit Orléanais
          </h1>
          <p className="text-lg md:text-xl font-light leading-relaxed mb-8">
            Retrouvrez les meilleures adresses de tous les professionnels, artisans
            et commerçants ainsi que les événements et sorties incontournables de votre ville.
          </p>
          <button
            className="px-6 py-3 bg-white text-gray-900 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300"
            onClick={discoverClick}
          >
            Découvrir
          </button>
        </motion.div>
      </div>

      <div
        data-navbar-sentinel
        className="absolute bottom-0 left-0 w-full h-px pointer-events-none"
        aria-hidden="true"
      />
    </section>
  );
}
