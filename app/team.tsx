import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";

export const TeamsSection = () => {
  return (
    <section id="equipe" className="py-24 px-6 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-light text-gray-900 mb-6">
            Notre (petite) équipe
          </h2>
          <p className="text-xl text-gray-600 font-light">
            Des passionnés d'Orléans qui connaissent la ville sur le bout des
            doigts
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-12">
          <Card className="text-center border-0 shadow-none hover:shadow-sm transition-all duration-300 w-full max-w-sm">
            <CardHeader className="pb-8 bg-white">
              <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-6 relative overflow-hidden">
                <Image
                  src="/veronique.jpg"
                  alt="Photo de Véronique Penneroux"
                  fill
                  className="rounded-full object-cover"
                />
              </div>
              <CardTitle className="text-xl text-gray-900 font-light">
                Véronique Penneroux
              </CardTitle>
              <CardDescription className="text-gray-500 font-light">
                Rédactrice en chef
              </CardDescription>
            </CardHeader>
            <CardContent className="bg-white">
              <div className="flex justify-center flex-col gap-2">
                <p className="text-gray-600 leading-relaxed font-light">
                  Forte de plus de 25 années d'expertise en communication auprès
                  des plus grandes entreprises françaises, je suis ravie
                  aujourd'hui de vous présenter le Good Book, un magazine
                  Lifestyle dédié à l'élégance et à l'âme vibrante d'Orléans.
                </p>
                <a href="tel:+33783695390" className="text-gray-600 leading-relaxed font-light">
                  Tél.: 07 83 69 53 90
                </a>
              </div>
            </CardContent>
          </Card>

          {/* You can add more cards here */}
        </div>
      </div>
    </section>
  );
};
