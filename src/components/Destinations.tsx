import DestinationCard from "./DestinationCard";

const destinations = [
  {
    id: "cretace",
    title: "Crétacé",
    description: "Plongez 65 millions d'années en arrière. Découvrez les dinosaures et une nature préhistorique fascinante.",
    imageSrc: "/images/dinosaurs.png",
    imageAlt: "Destination Crétacé — dinosaures",
  },
  {
    id: "japon",
    title: "Japon Féodal",
    description: "Vivez l'ère des samouraïs. Art, culture et traditions du Japon ancien.",
    imageSrc: "/images/japan.png",
    imageAlt: "Destination Japon Féodal",
  },
  {
    id: "viking",
    title: "Ère Viking",
    description: "Explorez les fjords nordiques et l'âge des Vikings.",
    imageSrc: "/images/vikings.png",
    imageAlt: "Destination Ère Viking",
  },
];

export default function Destinations() {
  return (
    <section id="destinations" className="pt-20 pb-32 px-6 bg-[#0f0f0f]">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-[var(--foreground)] mb-12">
          Nos destinations
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {destinations.map((d) => (
            <DestinationCard
              key={d.id}
              title={d.title}
              description={d.description}
              imageSrc={d.imageSrc}
              imageAlt={d.imageAlt}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
