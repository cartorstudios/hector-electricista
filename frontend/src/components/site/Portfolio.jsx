import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, MapPin, Maximize2 } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { PORTFOLIO } from "@/data/site";

export default function Portfolio() {
  const [active, setActive] = useState(null);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const track = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section id="trabajos" className="scroll-mt-24 border-t border-line bg-surface/60 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.25em] text-volt">02 / Portfolio</p>
              <h2 className="mt-4 max-w-3xl font-display text-4xl font-black uppercase leading-[0.95] tracking-tight text-t1 sm:text-5xl lg:text-6xl">
                Trabajos ejecutados <span className="grad-text">en la zona</span>
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-t2 sm:text-base">
                Cada obra documentada con prolijidad técnica y respeto por los tiempos acordados.
              </p>
            </div>
            <span className="index-num hidden text-8xl md:block">02</span>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 0.06}>
              <button
                data-testid={`portfolio-item-${i}`}
                onClick={() => setActive(p)}
                onMouseMove={track}
                className="group relative block w-full text-left"
              >
                <div className="glow-ring-none relative overflow-hidden rounded-2xl border border-line transition-all duration-300 group-hover:border-volt/40 group-hover:shadow-[0_0_0_1px_rgba(255,208,0,0.25),0_20px_50px_rgba(0,0,0,0.45)]">
                  <img src={p.img} alt={p.title} loading="lazy" className="h-64 w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/20 to-transparent" />
                  <span className="absolute right-3 top-3 rounded-full border border-line bg-ink/70 p-2.5 text-t2 backdrop-blur-sm transition-colors group-hover:border-volt group-hover:text-volt">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-volt">
                      <MapPin className="h-3 w-3" /> {p.loc}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-extrabold uppercase text-t1">{p.title}</h3>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-t2">{p.spec}</p>
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.2em] text-t3">
            * Fotos de referencia de la demo — se reemplazan por los trabajos reales de Héctor.
          </p>
        </Reveal>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/90 p-5 backdrop-blur-md"
            onClick={() => setActive(null)}
            data-testid="portfolio-lightbox"
          >
            <motion.figure
              initial={{ scale: 0.94, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 20 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="glow-ring relative max-h-[88vh] w-full max-w-3xl overflow-hidden rounded-2xl bg-card"
              onClick={(e) => e.stopPropagation()}
            >
              <img src={active.img} alt={active.title} className="max-h-[62vh] w-full object-cover" />
              <figcaption className="flex items-center justify-between gap-4 p-6">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-volt">{active.loc} · {active.spec}</p>
                  <h3 className="mt-2 font-display text-2xl font-extrabold uppercase text-t1">{active.title}</h3>
                </div>
                <button
                  data-testid="portfolio-lightbox-close"
                  onClick={() => setActive(null)}
                  className="rounded-full border border-line p-2.5 text-t2 transition-colors hover:border-volt hover:text-volt"
                  aria-label="Cerrar"
                >
                  <X className="h-5 w-5" />
                </button>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
