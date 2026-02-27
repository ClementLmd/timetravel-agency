import Hero from "@/components/Hero";
import Destinations from "@/components/Destinations";
import Chatbot from "@/components/Chatbot";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <Destinations />
        <footer className="py-8 px-6 bg-[#0a0a0a] border-t border-gray-800 text-center text-gray-500 text-sm">
          TimeTravel Agency — Projet pédagogique. Voyages temporels fictifs.
        </footer>
      </main>
      <Chatbot />
    </>
  );
}
