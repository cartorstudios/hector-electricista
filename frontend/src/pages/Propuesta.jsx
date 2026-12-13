import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "sonner";
import {
  Copy,
  ExternalLink,
  MessageSquareText,
  Star,
  Globe,
  FolderOpen,
  Search,
  CheckCircle2,
  ArrowRight,
  Inbox,
} from "lucide-react";
import Logo from "@/components/Logo";
import { Reveal, lineVariants } from "@/components/Reveal";
import { EMAIL_DRAFT, WA_PITCH, PHONE_DISPLAY, ADDRESS } from "@/data/site";

const FINDINGS = [
  {
    icon: Star,
    title: "Buenas valoraciones, poca información pública",
    desc: "Tus clientes te recomiendan bien, pero en internet no hay un lugar oficial donde se vean tus trabajos.",
  },
  {
    icon: Search,
    title: "Sin página web propia identificada",
    desc: "Cuando buscan un electricista en Don Torcuato, no aparece un sitio tuyo. Esas consultas se van a otros.",
  },
  {
    icon: FolderOpen,
    title: "Sin portfolio online claramente identificable",
    desc: "No hay fotos de tus trabajos centralizadas para mostrar antes de que te llamen.",
  },
];

const BENEFITS = [
  "Un sitio propio que sí aparece cuando buscan electricista o aire acondicionado en la zona.",
  "Portfolio online con fotos de tus trabajos reales, siempre a mano para mostrar.",
  "Cada visitante te escribe directo a tu WhatsApp, sin intermediarios ni comisiones.",
  "El formulario guarda las consultas con nombre, teléfono, email y detalle del trabajo.",
  "Un panel exclusivo donde ves todas las consultas y les respondés con un clic.",
  "Presencia profesional a la altura de tu matrícula: teléfono, dirección y zona claros.",
  "Todo editable: fotos, servicios y zonas se ajustan a tus trabajos y zona reales.",
];

export default function Propuesta() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(`Asunto: ${EMAIL_DRAFT.subject}\n\n${EMAIL_DRAFT.body}`);
      setCopied(true);
      toast.success("Email copiado. Listo para pegar y enviar.");
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error("No se pudo copiar. Seleccioná el texto manualmente.");
    }
  };

  return (
    <main className="mesh-bg relative min-h-screen bg-ink" data-testid="propuesta-root">
      <div className="noise" aria-hidden="true" />

      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full border border-line bg-ink/85 pl-5 pr-2 shadow-[0_12px_40px_rgba(0,0,0,0.5)] backdrop-blur-md">
          <Logo mark="letter" title="CARTOR STUDIOS" sub="Propuesta para Héctor" />
          <Link to="/" data-testid="proposal-open-demo-button" className="btn-volt-sm">
            <ExternalLink className="h-3.5 w-3.5" /> Ver la web demo
          </Link>
        </div>
      </header>

      <section className="relative overflow-hidden pt-36 pb-20">
        <div className="circuit-grid absolute inset-0" />
        <div className="pointer-events-none absolute -top-32 right-1/4 h-[420px] w-[420px] rounded-full bg-cy/5 blur-[130px]" />
        <div className="relative z-10 mx-auto max-w-5xl px-5 md:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="chip"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-volt opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-volt" />
            </span>
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.25em] text-t2">
              Propuesta estratégica exclusiva para Héctor
            </span>
          </motion.div>

          <h1 className="mt-8 font-display text-[clamp(2.6rem,7.5vw,5.5rem)] font-black uppercase leading-[0.92] tracking-tight">
            {["TU TRABAJO YA HABLA.", "AHORA QUE SE VEA."].map((t, i) => (
              <span key={t} className="block overflow-hidden pb-1">
                <motion.span
                  className={`block ${i === 1 ? "grad-text" : "text-t1"}`}
                  custom={i}
                  variants={lineVariants}
                  initial="hidden"
                  animate="show"
                >
                  {t}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.7 }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-t2 sm:text-lg"
          >
            Hicimos el relevamiento de tu negocio y armamos la solución: esta web demo hecha con tus datos reales — {PHONE_DISPLAY} · {ADDRESS}.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.7 }}
            className="mt-9 flex flex-col gap-4 sm:flex-row"
          >
            <Link to="/" data-testid="proposal-open-demo-button" className="btn-volt">
              <ExternalLink className="h-4 w-4" /> Recorrer la web demo
            </Link>
            <a href={WA_PITCH} target="_blank" rel="noopener noreferrer" data-testid="proposal-whatsapp-pitch-cta" className="btn-ghost">
              <MessageSquareText className="h-4 w-4" /> Enviar por WhatsApp
            </a>
          </motion.div>
        </div>
      </section>

      <section className="border-t border-line bg-surface/60 py-20 md:py-28">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.25em] text-volt">01 / Diagnóstico</p>
                <h2 className="mt-4 font-display text-4xl font-black uppercase tracking-tight text-t1 sm:text-5xl">
                  Lo que encontramos hoy
                </h2>
              </div>
              <span className="index-num hidden text-8xl md:block">01</span>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {FINDINGS.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.08}>
                <article className="glass-card card-hover h-full p-7" data-testid={`proposal-finding-${i}`}>
                  <span className="inline-flex rounded-full bg-volt/10 p-3">
                    <f.icon className="h-6 w-6 text-volt" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-extrabold uppercase leading-tight text-t1">{f.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-t2">{f.desc}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-t3">
              Fuente: relevamiento de prospectos Cartor Studios, 13/12/2026.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-5xl gap-14 px-5 md:px-8 lg:grid-cols-2">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.25em] text-volt">02 / Beneficios</p>
                <h2 className="mt-4 font-display text-4xl font-black uppercase leading-[0.95] tracking-tight text-t1 sm:text-5xl">
                  Qué te lleva <span className="grad-text">tener tu web</span>
                </h2>
              </div>
              <span className="index-num hidden text-8xl md:block">02</span>
            </div>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-t2 sm:text-base">
              No es solo "tener página": es que cada búsqueda en la zona termine con tu WhatsApp sonando.
            </p>
            <div className="glass-card mt-10 flex items-center gap-4 p-6">
              <span className="inline-flex shrink-0 rounded-full bg-cy/10 p-3">
                <Globe className="h-6 w-6 text-cy" />
              </span>
              <p className="text-sm text-t2">
                Tu dominio propio (ej.: <span className="font-mono text-volt">hectorelectricista.com.ar</span>) queda listo para conectar cuando das el sí.
              </p>
            </div>
            <Link to="/panel" data-testid="proposal-panel-link" className="glass-card card-hover mt-4 flex items-center gap-4 p-6">
              <span className="inline-flex shrink-0 rounded-full bg-volt/10 p-3">
                <Inbox className="h-6 w-6 text-volt" />
              </span>
              <p className="text-sm text-t1">
                <span className="font-display text-base font-bold uppercase">Panel de consultas incluido</span>
                <span className="mt-0.5 block text-t2">Mirá en vivo cómo llegan las consultas con nombre y teléfono →</span>
              </p>
            </Link>
          </Reveal>
          <div>
            {BENEFITS.map((b, i) => (
              <Reveal key={b} delay={i * 0.05}>
                <div className="group flex items-start gap-5 rounded-xl border-b border-line py-5 pr-4 transition-all duration-300 hover:bg-surface/70 hover:pl-3" data-testid={`proposal-benefit-${i}`}>
                  <span className="font-mono text-xs font-bold text-volt">0{i + 1}</span>
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cy" />
                  <p className="text-sm leading-relaxed text-t1">{b}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-surface/60 py-20 md:py-28">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.25em] text-volt">03 / El email listo</p>
                <h2 className="mt-4 font-display text-4xl font-black uppercase tracking-tight text-t1 sm:text-5xl">
                  Borrador formal para enviarle
                </h2>
              </div>
              <span className="index-num hidden text-8xl md:block">03</span>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="glass-card relative mt-10 overflow-hidden" data-testid="proposal-email-draft">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cy/50 via-volt to-cy/50" />
              <div className="flex items-center justify-between gap-4 border-b border-line px-6 py-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-t3">Destinatario: Héctor · {PHONE_DISPLAY}</p>
                <button
                  onClick={copyEmail}
                  data-testid="proposal-copy-email-button"
                  className="btn-volt-sm shrink-0"
                >
                  {copied ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? "Copiado" : "Copiar email"}
                </button>
              </div>
              <div className="p-6 md:p-8">
                <p className="font-mono text-xs text-volt">Asunto: {EMAIL_DRAFT.subject}</p>
                <div className="mt-5 whitespace-pre-line font-body text-sm leading-relaxed text-t2">{EMAIL_DRAFT.body}</div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="hazard mt-16 w-full rounded-full" />
            <div className="mt-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div>
                <h3 className="font-display text-3xl font-black uppercase text-t1">¿Lo charlamos?</h3>
                <p className="mt-2 text-sm text-t2">Mandale el mensaje por WhatsApp o escribile al correo con el borrador copiado.</p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a href={WA_PITCH} target="_blank" rel="noopener noreferrer" data-testid="proposal-whatsapp-pitch-cta" className="btn-volt">
                  <MessageSquareText className="h-4 w-4" /> WhatsApp de Héctor
                </a>
                <Link to="/" data-testid="proposal-open-demo-footer" className="btn-ghost">
                  Ver la demo <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-line bg-ink py-10">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 px-5 font-mono text-[10px] uppercase tracking-[0.18em] text-t3 md:flex-row md:items-center md:justify-between md:px-8">
          <p>Propuesta preparada por Cartor Studios</p>
          <p>Relevamiento 13/12/2026 · prospectos_cartor_studios.xlsx</p>
        </div>
      </footer>
    </main>
  );
}
