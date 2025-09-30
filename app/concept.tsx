import SectionsGrid from "./sections-grid";

export const ConceptSection = () => {
  return (
    <section id="concept" className="py-24 px-6 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-light text-gray-900 mb-6">
            Notre Concept
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto font-light leading-relaxed">
            Good Book vous informe quotidiennement sur les réseaux de tout ce qui se passe dans votre ville.
            Soyez les premiers à profiter des bons plans, remises ou découvrez en avant-première les nouveaux commerces, artisans et événements.
          </p>
        </div>

        <SectionsGrid />
      </div>
    </section>
  );
};
