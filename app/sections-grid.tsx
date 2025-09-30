import { MapPin, Heart, Coffee, Star, Calendar, Brush, Briefcase, Truck, Wine, Utensils, CarFront } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";

const sections = [
  {
    title: "Lifestyle",
    description: "Découvrez les tendances, adresses et expériences qui rythment le quotidien des Orléanais.",
    icon: Star,
  },
  {
    title: "Bar & Restaurants",
    description: "Explorez les meilleurs cafés, bars et restaurants de la ville pour tous les goûts.",
    icon: Wine,
  },
  {
    title: "Bien être",
    description: "Prenez soin de vous grâce aux spas, salles de sport et activités bien-être d'Orléans.",
    icon: Heart,
  },
  {
    title: "Goûts & Saveurs",
    description: "Savourez les spécialités locales et les créations gourmandes proposées par les commerçants.",
    icon: Utensils,
  },
  {
    title: "Événements et Loisirs",
    description: "Ne manquez rien des événements culturels, concerts, expositions et loisirs d'Orléans.",
    icon: Calendar,
  },
  {
    title: "Décoration & Art de Vivre",
    description: "Découvrez les boutiques et artisans qui embellissent votre intérieur et votre quotidien.",
    icon: Brush,
  },
  {
    title: "Business",
    description: "Rencontrez les entrepreneurs et entreprises locales qui font vivre l’économie orléanaise.",
    icon: Briefcase,
  },
  {
    title: "Auto & Moto",
    description: "Trouvez les services, garages et événements pour les passionnés de voitures et motos.",
    icon: CarFront,
  },
];

export default function SectionsGrid() {
  return (
    <div className="flex flex-wrap justify-center gap-12">
      {sections.map((section) => {
        const Icon = section.icon;
        return (
          <Card
            key={section.title}
            className="border-0 shadow-none bg-[#d9d9d9] hover:shadow-sm transition-all duration-300 w-full max-w-sm"
          >
            <CardHeader className="pb-6 flex flex-col items-center">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                <Icon className="w-6 h-6 text-gray-700" />
              </div>
              <CardTitle className="text-xl text-gray-900 font-light text-center">
                {section.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-gray-600 leading-relaxed font-light text-center">
                {section.description}
              </CardDescription>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}