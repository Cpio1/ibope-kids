import { MotionProvider } from "@/components/MotionProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { SkipLink } from "@/components/SkipLink";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Groups } from "@/components/sections/Groups";
import { Nutrition } from "@/components/sections/Nutrition";
import { Clubs } from "@/components/sections/Clubs";
import { Gallery } from "@/components/sections/Gallery";
import { Documents } from "@/components/sections/Documents";
import { Contacts } from "@/components/sections/Contacts";
import { Wave } from "@/components/decor/Shapes";

/* Порядок секций и цвета волнистых переходов (цвет волны = фон следующей секции). */
export default function Home() {
  return (
    <MotionProvider>
      <SkipLink />
      <Header />
      <main id="main">
        <Hero />
        <div className="bg-cream"><Wave fill="#FFFFFF" /></div>
        <About />
        <div className="bg-white"><Wave fill="#FFF8EF" flip /></div>
        <Groups />
        <div className="bg-cream"><Wave fill="#DCF5EE" /></div>
        <Nutrition />
        <div className="bg-mint-soft"><Wave fill="#FFF8EF" flip /></div>
        <Clubs />
        <div className="bg-cream"><Wave fill="#FFFFFF" /></div>
        <Gallery />
        <div className="bg-white"><Wave fill="#FFF2CC" flip /></div>
        <Documents />
        <div className="bg-sun-soft"><Wave fill="#FFF8EF" /></div>
        <Contacts />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </MotionProvider>
  );
}
