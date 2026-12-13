import { MessageSquareText } from "lucide-react";
import Nav from "@/components/site/Nav";
import Hero from "@/components/site/Hero";
import Ticker from "@/components/site/Marquee";
import Services from "@/components/site/Services";
import Portfolio from "@/components/site/Portfolio";
import Zone from "@/components/site/Zone";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";
import { WA_DEFAULT } from "@/data/site";

export default function Site() {
  return (
    <main className="relative min-h-screen bg-ink" data-testid="site-root">
      <div className="noise" aria-hidden="true" />
      <Nav />
      <Hero />
      <Ticker />
      <Services />
      <Portfolio />
      <Zone />
      <Contact />
      <Footer />

      <a
        href={WA_DEFAULT}
        target="_blank"
        rel="noopener noreferrer"
        data-testid="mobile-sticky-whatsapp"
        className="fixed inset-x-4 bottom-4 z-[60] flex items-center justify-center gap-3 bg-volt px-6 py-4 font-mono text-xs font-bold uppercase tracking-[0.18em] text-ink shadow-[0_8px_30px_rgba(255,208,0,0.25)] lg:hidden"
      >
        <MessageSquareText className="h-4 w-4" />
        Pedir presupuesto por WhatsApp
      </a>
    </main>
  );
}
