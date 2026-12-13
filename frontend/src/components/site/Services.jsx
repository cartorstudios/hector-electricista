import { CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SERVICES } from "@/data/site";

export default function Services() {
  return (
    <section id="servicios" className="relative scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.25em] text-volt">01 / Servicios</p>
              <h2 className="mt-4 max-w-3xl font-display text-4xl font-black uppercase leading-[0.95] tracking-tight text-t1 sm:text-5xl lg:text-6xl">
                Todo lo que anda <span className="grad-text">detrás de la pared</span>
              </h2>
            </div>
            <span className="index-num hidden text-8xl md:block">01</span>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-12">
          {SERVICES.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.06} className={s.span}>
              <article
                data-testid={`service-card-${s.id}`}
                className="glass-card card-hover spotlight group relative flex h-full flex-col overflow-hidden"
              >
                <span className="index-num pointer-events-none absolute right-5 top-4 z-[3] text-6xl opacity-60">0{i + 1}</span>
                <div className="relative h-44 overflow-hidden md:h-52">
                  <img
                    src={s.img}
                    alt={s.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                  <span className="chip absolute left-4 top-4 font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-volt">
                    {s.tag}
                  </span>
                </div>
                <div className="relative z-[3] flex flex-1 flex-col p-6 md:p-8">
                  <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-t1 md:text-3xl">{s.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-t2">{s.desc}</p>
                  <ul className="mt-5 space-y-2 border-t border-line pt-5">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-wider text-t2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-volt" /> {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
