import { useState } from "react";
import { MapPin, MessageSquareText, Send } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { ADDRESS, QUOTE_SERVICES, WA_QUOTE } from "@/data/site";

const ZONES = ["Don Torcuato", "Zona Norte GBA", "Otra zona (consulto igual)"];

export default function Zone() {
  const [service, setService] = useState(QUOTE_SERVICES[0]);
  const [zone, setZone] = useState(ZONES[0]);

  return (
    <section id="cobertura" className="mesh-bg scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-2">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.25em] text-volt">03 / Cobertura</p>
              <h2 className="mt-4 font-display text-4xl font-black uppercase leading-[0.95] tracking-tight text-t1 sm:text-5xl lg:text-6xl">
                Base en Don Torcuato, <span className="grad-text">trabajo en toda la zona</span>
              </h2>
            </div>
            <span className="index-num hidden text-8xl md:block">03</span>
          </div>

          <div className="mt-10 space-y-4">
            <div className="glass-card card-hover flex items-start gap-4 p-6">
              <span className="rounded-full bg-volt/10 p-3">
                <MapPin className="h-5 w-5 text-volt" />
              </span>
              <div>
                <p className="font-display text-lg font-bold uppercase text-t1">Don Torcuato — atención prioritaria</p>
                <p className="mt-1 text-sm text-t2">{ADDRESS}</p>
              </div>
            </div>
            <div className="glass-card card-hover flex items-start gap-4 p-6">
              <span className="rounded-full bg-cy/10 p-3">
                <MapPin className="h-5 w-5 text-cy" />
              </span>
              <div>
                <p className="font-display text-lg font-bold uppercase text-t1">Zona Norte GBA — alrededores</p>
                <p className="mt-1 text-sm text-t2">Consultá por tu localidad: respondemos con la disponibilidad del día.</p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="glass-card relative overflow-hidden p-6 md:p-8">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-volt/80 via-volt to-volt/30" />
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-volt">Presupuesto rápido</p>
            <h3 className="mt-3 font-display text-3xl font-extrabold uppercase text-t1">Abrí WhatsApp con los datos ya ordenados</h3>
            <p className="mt-3 text-sm leading-relaxed text-t2">
              Elegí el tipo de trabajo y tu zona: se abre un mensaje listo para enviar a Héctor.
            </p>

            <div className="mt-8 space-y-5">
              <div>
                <label htmlFor="quote-service" className="font-mono text-[10px] uppercase tracking-[0.2em] text-t3">Tipo de trabajo</label>
                <select
                  id="quote-service"
                  data-testid="quick-quote-service-select"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="field mt-2 appearance-none"
                >
                  {QUOTE_SERVICES.map((s) => (
                    <option key={s} value={s} className="bg-surface">{s}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="quote-zone" className="font-mono text-[10px] uppercase tracking-[0.2em] text-t3">Tu localidad</label>
                <input
                  id="quote-zone"
                  data-testid="quick-quote-zone-input"
                  type="text"
                  value={zone}
                  onChange={(e) => setZone(e.target.value)}
                  placeholder="Ej.: Don Torcuato"
                  className="field mt-2"
                />
              </div>
              <a
                href={WA_QUOTE(service, zone || "Zona Norte")}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="quick-quote-submit-whatsapp"
                className="btn-volt w-full"
              >
                <Send className="h-4 w-4" />
                Enviar consulta por WhatsApp
              </a>
              <p className="flex items-center justify-center gap-2 font-mono text-[10px] uppercase tracking-widest text-t3">
                <MessageSquareText className="h-3.5 w-3.5 text-volt" /> Respondé Héctor directamente
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
