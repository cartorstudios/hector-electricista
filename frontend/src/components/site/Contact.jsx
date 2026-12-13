import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { MessageSquareText, MapPin, Phone, UserCheck, Send } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { WA_DEFAULT, PHONE_DISPLAY, ADDRESS } from "@/data/site";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [sending, setSending] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    try {
      await axios.post(`${API}/leads`, form);
      toast.success("Consulta enviada. Héctor la recibe al instante.");
      setForm({ name: "", phone: "", email: "", message: "" });
    } catch {
      toast.error("No se pudo enviar. Probá directo por WhatsApp.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contacto" className="scroll-mt-24 border-t border-line bg-surface/60 py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-2">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.25em] text-volt">04 / Contacto</p>
              <h2 className="mt-4 font-display text-4xl font-black uppercase leading-[0.95] tracking-tight text-t1 sm:text-5xl lg:text-6xl">
                Pedí presupuesto <span className="grad-text">sin vueltas</span>
              </h2>
            </div>
            <span className="index-num hidden text-8xl md:block">04</span>
          </div>
          <p className="mt-5 max-w-md text-base leading-relaxed text-t2">
            Escribinos por WhatsApp o dejá tu consulta en el formulario: te la armamos ordenada y Héctor responde directo.
          </p>

          <div className="mt-10 space-y-4">
            <a href={WA_DEFAULT} target="_blank" rel="noopener noreferrer" data-testid="contact-whatsapp-cta" className="btn-volt w-full">
              <MessageSquareText className="h-4 w-4" /> {PHONE_DISPLAY} — WhatsApp
            </a>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="glass-card flex items-center gap-3 p-4">
                <Phone className="h-4 w-4 shrink-0 text-volt" />
                <p className="font-mono text-[11px] uppercase tracking-wider text-t2">Llamadas: {PHONE_DISPLAY}</p>
              </div>
              <div className="glass-card flex items-center gap-3 p-4">
                <UserCheck className="h-4 w-4 shrink-0 text-volt" />
                <p className="font-mono text-[11px] uppercase tracking-wider text-t2">Atiende Héctor</p>
              </div>
            </div>
            <div className="glass-card flex items-center gap-3 p-4">
              <MapPin className="h-4 w-4 shrink-0 text-volt" />
              <p className="font-mono text-[11px] uppercase tracking-wider text-t2">{ADDRESS}</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} data-testid="contact-form" className="glass-card relative overflow-hidden p-6 md:p-8">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-volt/30 via-volt to-volt/30" />
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-volt">Formulario de consulta</p>
            <div className="mt-7 space-y-5">
              <div>
                <label htmlFor="lead-name" className="font-mono text-[10px] uppercase tracking-[0.2em] text-t3">Tu nombre</label>
                <input
                  id="lead-name"
                  data-testid="contact-form-name-input"
                  type="text"
                  required
                  minLength={2}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Nombre y apellido"
                  className="field mt-2"
                />
              </div>
              <div>
                <label htmlFor="lead-phone" className="font-mono text-[10px] uppercase tracking-[0.2em] text-t3">Tu teléfono</label>
                <input
                  id="lead-phone"
                  data-testid="contact-form-phone-input"
                  type="tel"
                  required
                  minLength={6}
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+54 11 ..."
                  className="field mt-2"
                />
              </div>
              <div>
                <label htmlFor="lead-email" className="font-mono text-[10px] uppercase tracking-[0.2em] text-t3">Tu email <span className="text-t3/70">(opcional)</span></label>
                <input
                  id="lead-email"
                  data-testid="contact-form-email-input"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="tu@email.com"
                  className="field mt-2"
                />
              </div>
              <div>
                <label htmlFor="lead-message" className="font-mono text-[10px] uppercase tracking-[0.2em] text-t3">¿Qué necesitás?</label>
                <textarea
                  id="lead-message"
                  data-testid="contact-form-message-input"
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Ej.: instalar un split de 3000 frigorías en el living..."
                  className="field mt-2 resize-none"
                />
              </div>
              <button type="submit" data-testid="contact-form-submit-button" disabled={sending} className="btn-volt w-full">
                <Send className="h-4 w-4" />
                {sending ? "Enviando..." : "Enviar consulta"}
              </button>
              <p className="text-center font-mono text-[10px] uppercase tracking-widest text-t3">
                La consulta queda guardada con nombre y teléfono
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
