import Image from "next/image";

type DestinationCardProps = {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
};

export default function DestinationCard({ title, description, imageSrc, imageAlt }: DestinationCardProps) {
  return (
    <article className="rounded-xl overflow-hidden bg-[#1a1a1a] border border-gray-800 hover:scale-105 hover:border-[var(--accent)]/50 transition-transform duration-300">
      <div className="relative h-48 md:h-56">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <div className="p-5">
        <h3 className="text-xl font-semibold text-[var(--foreground)] mb-2">{title}</h3>
        <p className="text-gray-400 text-sm">{description}</p>
      </div>
    </article>
  );
}
