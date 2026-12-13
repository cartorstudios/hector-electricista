import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MessageSquareText, ArrowDown, MapPin, Zap } from "lucide-react";
import { WA_DEFAULT, ADDRESS, PHONE_DISPLAY, scrollToSection } from "@/data/site";
import { lineVariants } from "@/components/Reveal";

const HEADLINE = [
  { text: "ELECTRICIDAD", cls: "text-t1" },
  { text: "MATRICULADA &", cls: "text-outline" },
  { text: "CLIMATIZACIÓN", cls: "grad-text" },
];

const RIBBON = [
  { label: "TENSIÓN NOMINAL", val: "220V / 380V TRIFÁSICA" },
  { label: "NORMATIVA", val: "AEA 90364 & IRAM" },
  { label: "BASE OPERATIVA", val: "DON TORCUATO" },
  { label: "CONTACTO DIRECTO", val: PHONE_DISPLAY },
];

const Clock = () => {
  const [now, setNow] = useState("");
  useEffect(() => {
    const tick = () =>
      setNow(
        new Intl.DateTimeFormat("es-AR", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
          timeZone: "America/Argentina/Buenos_Aires",
        }).format(new Date())
      );
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);
  return <span data-testid="hero-art-clock">{now} ART</span>;
};

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yImg = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, 40]);

  return (
    <section ref={ref} className="mesh-bg relative flex min-h-screen flex-col justify-center overflow-hidden pt-28 pb-16">
      <div className="circuit-grid absolute inset-0" />
      <div className="pointer-events-none absolute -top-40 left-1/3 h-[480px] w-[480px] rounded-full bg-volt/10 blur-[140px]" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-12 lg:gap-8">
        <motion.div style={{ y: yText }} className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="chip"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cy opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cy" />
            </span>
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.25em] text-t2">
              Disponible en Don Torcuato y Zona Norte
            </span>
          </motion.div>

          <h1 className="mt-8 font-display text-[clamp(3.2rem,9.5vw,7.5rem)] font-black uppercase leading-[0.9] tracking-tight">
            {HEADLINE.map((l, i) => (
              <span key={l.text} className="block overflow-hidden pb-1">
                <motion.span
                  className={`block ${l.cls}`}
                  custom={i}
                  variants={lineVariants}
                  initial="hidden"
                  animate="show"
                >
                  {l.text}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.7 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-t2 sm:text-lg"
          >
            Instalaciones, reparaciones y mantenimiento con firma profesional en Don Torcuato y alrededores. Diagnóstico rápido, tableros en orden y frío garantizado.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95, duration: 0.7 }}
            className="mt-9 flex flex-col gap-4 sm:flex-row"
          >
            <a href={WA_DEFAULT} target="_blank" rel="noopener noreferrer" data-testid="hero-whatsapp-cta-button" className="btn-volt">
              <MessageSquareText className="h-4 w-4" />
              Pedir presupuesto por WhatsApp
            </a>
            <a
              href="#servicios"
              data-testid="hero-services-anchor-button"
              onClick={(e) => { e.preventDefault(); scrollToSection("#servicios"); }}
              className="btn-ghost"
            >
              Ver servicios
              <ArrowDown className="h-4 w-4" />
            </a>
          </motion.div>
        </motion.div>

        <motion.div style={{ y: yImg }} className="relative hidden lg:col-span-5 lg:block">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="glow-ring relative overflow-hidden rounded-2xl"
          >
            <img
              src="https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?crop=entropy&cs=srgb&fm=jpg&q=85&auto=format"
              alt="Tablero eléctrico con disyuntores verificado por Héctor"
              className="h-[520px] w-full object-cover"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-ink/20" />
            <div className="chip absolute left-4 top-4">
              <span className="h-1.5 w-1.5 animate-led rounded-full bg-cy" />
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-t2">En servicio</span>
            </div>
            <div className="absolute bottom-4 left-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-volt">
              <Zap className="h-3.5 w-3.5" /> 220V · Tablero principal
            </div>
            <span className="absolute right-3 top-3 font-mono text-lg text-t2">+</span>
            <span className="absolute bottom-3 right-3 font-mono text-lg text-t2">+</span>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="relative z-10 mx-auto mt-14 w-full max-w-7xl px-5 md:px-8"
      >
        <div className="glass-card grid grid-cols-2 overflow-hidden lg:grid-cols-4">
          {RIBBON.map((r, i) => (
            <div key={r.label} className={`px-5 py-4 ${i % 2 === 1 ? "border-l border-line" : ""} ${i > 1 ? "max-lg:border-t max-lg:border-line" : ""} lg:border-l lg:border-line lg:first:border-l-0`}>
              <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-t3">{r.label}</p>
              <p className="mt-1 truncate font-mono text-xs font-medium text-t1 sm:text-sm" title={r.val}>{r.val}</p>
            </div>
          ))}
        </div>
        <div className="mt-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-t3">
          <span className="flex items-center gap-2"><MapPin className="h-3 w-3 text-volt" /> {ADDRESS}</span>
          <Clock />
        </div>
      </motion.div>

      <svg className="pointer-events-none absolute bottom-6 left-0 z-0 w-full opacity-30" height="60" viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none">
        <motion.path
          d="M0 30 H420 L470 8 H610 L650 52 H830 L870 30 H1440"
          stroke="#FFD000"
          strokeWidth="1.5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 1.1, duration: 2.2, ease: "easeInOut" }}
        />
      </svg>
    </section>
  );
}
