export default function EditorialSection() {
  return (
    <article className="max-w-4xl mx-auto p-8 bg-white rounded-2xl shadow-sm border border-neutral-100 text-neutral-700 leading-relaxed text-base">
    
    <div className="mb-6">
        <p className="text-xs uppercase tracking-[0.2em] text-[#C5A059] font-medium mb-1">
          Bienvenue chez vous
        </p>
        <h2 className="text-2xl sm:text-3xl font-serif text-neutral-900 font-normal">
          Le Style comme Signature
        </h2>
        <p className="mt-2 text-neutral-600 font-light italic">
        Bienvenue dans l'antre des passionnés de mode masculine. 
        Ici, chaque pièce est pensée pour affirmer votre présence avec subtilité et caractère.
         Installez-vous, vous êtes exactement là où vous devez être.
        </p>
      </div>


      {/* Image agrandie avec float-left */}
      <img
        src="/image/s1.jpg" // Remplace par le chemin de ta photo
        alt="Surchemise"
        className="float-left mr-6 mb-4 w-full sm:w-1/2 md:w-[380px] h-[480px] object-cover rounded-xl shadow-md"
      />

      {/* Texte style magazine de mode qui entoure l'image */}
      <p className="mb-4 first-letter:float-left first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:mr-3 first-letter:text-[#C5A059] first-letter:leading-none">
        Aujourd’hui, le vestiaire masculin ne s'encombre plus de compromis entre confort et distinction. La surchemise s’impose comme la pièce maîtresse d'une silhouette structurée, à la croisée de l'artisanat textile et de l'allure urbaine.
      </p>

      <p className="mb-4">
        Taillée dans des matières d’exception — laines peignées, cotons lourds ou velours ras —, chaque pièce incarne un luxe discret. C’est l’expression d’une élégance nonchalante, pensée pour l'homme contemporain qui traverse les saisons avec aisance.
      </p>

      <p>
        Explorer notre collection, c'est adopter un vestiaire intemporel où la précision des coupes rencontre l'authenticité des matières. Une invitation à affirmer son style, tout simplement.
      </p>

      {/* Invalidation du flux flottant pour garder la carte ajustée */}
      <div className="clear-both" />
      
    </article>
  );
}