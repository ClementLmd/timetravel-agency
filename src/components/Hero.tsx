"use client";

export default function Hero() {
  const scrollToDestinations = () => {
    document.getElementById("destinations")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-[#0f0f0f] via-[#1a1a1a] to-[#0f0f0f] px-6 text-center">
      <h1 className="text-4xl md:text-6xl font-bold text-[var(--foreground)] mb-4">
        TimeTravel Agency
      </h1>
      <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-xl">
        Voyagez à travers les époques. Découvrez le Crétacé, le Japon féodal et l&apos;ère viking.
      </p>
      <button
        type="button"
        onClick={scrollToDestinations}
        className="px-8 py-3 rounded-lg bg-[var(--accent)] text-[#0f0f0f] font-semibold hover:opacity-90 transition-opacity cursor-pointer"
      >
        Explorer les destinations
      </button>
      <div className="mt-12 w-full max-w-3xl">
        <video
          src="/images/Trailer.mp4"
          controls
          playsInline
          className="w-full rounded-lg border border-gray-800 shadow-xl"
          aria-label="Bande-annonce TimeTravel Agency"
        >
          Votre navigateur ne prend pas en charge la lecture vidéo.
        </video>
      </div>
    </section>
  );
}
