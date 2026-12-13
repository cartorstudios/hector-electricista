import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import { ArrowLeft, Copy, Inbox, Mail, MessageSquareText, Phone, RefreshCw } from "lucide-react";
import Logo from "@/components/Logo";
import { Reveal } from "@/components/Reveal";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const waFor = (phone) => {
  let d = (phone || "").replace(/\D/g, "");
  if (!d) return "https://wa.me/";
  if (d.length <= 10) d = "54" + d;
  return `https://wa.me/${d}?text=${encodeURIComponent("¡Hola! Te escribe Héctor, electricista matriculado. Te respondo por tu consulta de la web.")}`;
};

const fmtDate = (iso) =>
  new Intl.DateTimeFormat("es-AR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date(iso));

const initialsOf = (name) =>
  name.trim().split(/\s+/).slice(0, 2).map((w) => w[0].toUpperCase()).join("");

export default function Panel() {
  const [leads, setLeads] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async (silent = false) => {
    if (!silent) setRefreshing(true);
    try {
      const { data } = await axios.get(`${API}/leads?limit=200`);
      setLeads(data);
    } catch {
      if (!silent) toast.error("No se pudieron cargar las consultas.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    load();
    const t = setInterval(() => load(true), 15000);
    return () => clearInterval(t);
  }, [load]);

  const copyPhone = async (phone) => {
    try {
      await navigator.clipboard.writeText(phone);
      toast.success("Teléfono copiado.");
    } catch {
      toast.error("No se pudo copiar.");
    }
  };

  const hoy = (leads || []).filter((l) => new Date(l.created_at).toDateString() === new Date().toDateString()).length;

  return (
    <main className="mesh-bg relative min-h-screen bg-ink pb-24" data-testid="panel-root">
      <div className="noise" aria-hidden="true" />

      <header className="border-b border-line bg-ink/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
          <Logo />
          <div className="flex items-center gap-3">
            <Link to="/" data-testid="panel-back-demo" className="btn-ghost-sm">
              <ArrowLeft className="h-3.5 w-3.5" /> Ver la web
            </Link>
            <button onClick={() => load()} data-testid="panel-refresh-button" className="btn-volt-sm" disabled={refreshing}>
              <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`} />
              {refreshing ? "Actualizando" : "Actualizar"}
            </button>
          </div>
        </div>
      </header>

      <section className="relative z-10 mx-auto max-w-6xl px-5 pt-14 md:px-8">
        <Reveal>
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.25em] text-volt">Panel exclusivo de Héctor</p>
          <h1 className="mt-4 font-display text-5xl font-black uppercase leading-[0.95] tracking-tight text-t1 sm:text-6xl">
            Consultas que te deja <span className="grad-text">tu web</span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-t2 sm:text-base">
            Cada consulta queda guardada con nombre, teléfono, email y detalle del trabajo. Escribile o llamale directo desde acá.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          <Reveal delay={0.05}>
            <div className="glass-card p-6" data-testid="panel-stat-total">
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-t3">Consultas totales</p>
              <p className="mt-2 font-display text-5xl font-black text-volt">{leads ? leads.length : "—"}</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="glass-card p-6" data-testid="panel-stat-hoy">
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-t3">Recibidas hoy</p>
              <p className="mt-2 font-display text-5xl font-black text-cy">{leads ? hoy : "—"}</p>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="glass-card p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-t3">Se actualiza solo</p>
              <p className="mt-3 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-t2">
                <span className="h-2 w-2 animate-led rounded-full bg-cy" /> cada 15 segundos
              </p>
            </div>
          </Reveal>
        </div>

        {loading ? (
          <div className="mt-10 space-y-4">
            {[0, 1, 2].map((i) => (
              <div key={i} className="glass-card h-36 animate-pulse opacity-50" />
            ))}
          </div>
        ) : !leads || leads.length === 0 ? (
          <Reveal>
            <div className="glass-card mt-10 flex flex-col items-center border-dashed p-14 text-center">
              <Inbox className="h-12 w-12 text-volt" />
              <h2 className="mt-6 font-display text-3xl font-extrabold uppercase text-t1">Todavía no hay consultas</h2>
              <p className="mt-3 max-w-md text-sm text-t2">
                Cuando alguien escriba desde la web demo, la consulta aparece acá al instante. Probá mandando una vos mismo.
              </p>
              <Link to="/#contacto" data-testid="panel-empty-cta" className="btn-volt mt-8">
                <MessageSquareText className="h-4 w-4" /> Probar el formulario de la demo
              </Link>
            </div>
          </Reveal>
        ) : (
          <div className="mt-10 space-y-5">
            {leads.map((l, i) => (
              <Reveal key={l.id} delay={Math.min(i * 0.04, 0.2)}>
                <article className="glass-card card-hover relative overflow-hidden p-6 md:p-7" data-testid={`lead-card-${i}`}>
                  <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-volt via-volt/60 to-transparent" />
                  <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
                    <div className="flex items-start gap-4">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-volt to-amber-600 font-display text-lg font-black text-ink">
                        {initialsOf(l.name)}
                      </span>
                      <div>
                        <h2 className="font-display text-2xl font-extrabold uppercase text-t1">{l.name}</h2>
                        <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-wider text-t3">
                          <span>{fmtDate(l.created_at)}</span>
                          {l.email ? (
                            <span className="rounded-full border border-cy/40 px-2 py-0.5 text-cy">con email</span>
                          ) : (
                            <span className="text-t3/70">sin email</span>
                          )}
                        </p>
                        <p className="mt-3 flex items-center gap-2 font-mono text-sm text-t1">
                          <Phone className="h-4 w-4 text-volt" /> {l.phone}
                          <button
                            onClick={() => copyPhone(l.phone)}
                            data-testid={`lead-copy-phone-${i}`}
                            className="rounded-full border border-line p-1.5 text-t3 transition-colors hover:border-volt hover:text-volt"
                            aria-label="Copiar teléfono"
                          >
                            <Copy className="h-3.5 w-3.5" />
                          </button>
                        </p>
                        {l.email && (
                          <p className="mt-1.5 flex items-center gap-2 font-mono text-sm text-t2">
                            <Mail className="h-4 w-4 text-cy" /> {l.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col gap-3 md:items-end">
                      <a
                        href={waFor(l.phone)}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-testid={`lead-whatsapp-${i}`}
                        className="btn-volt-sm"
                      >
                        <MessageSquareText className="h-3.5 w-3.5" /> WhatsApp
                      </a>
                      {l.email ? (
                        <a href={`mailto:${l.email}?subject=Tu%20consulta%20—%20Héctor%20Electricista`} data-testid={`lead-email-${i}`} className="btn-ghost-sm">
                          <Mail className="h-3.5 w-3.5" /> Responder email
                        </a>
                      ) : (
                        <span className="btn-ghost-sm cursor-not-allowed opacity-40" data-testid={`lead-email-${i}`}>
                          <Mail className="h-3.5 w-3.5" /> Sin email
                        </span>
                      )}
                    </div>
                  </div>

                  {l.message && (
                    <blockquote className="mt-5 rounded-xl border-l-2 border-volt/60 bg-ink/50 px-5 py-4 text-sm leading-relaxed text-t2">
                      “{l.message}”
                    </blockquote>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
