import { useState } from "react";
import { MessageSquareText, Menu, X, FileText } from "lucide-react";
import Logo from "@/components/Logo";
import { WA_DEFAULT, scrollToSection } from "@/data/site";

const LINKS = [
  { hash: "#servicios", label: "Servicios", testid: "nav-services-link" },
  { hash: "#trabajos", label: "Trabajos", testid: "nav-portfolio-link" },
  { hash: "#cobertura", label: "Cobertura", testid: "nav-zone-link" },
  { hash: "#contacto", label: "Contacto", testid: "nav-contact-link" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  const go = (hash) => (e) => {
    e.preventDefault();
    setOpen(false);
    scrollToSection(hash);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full border border-line bg-ink/85 pl-5 pr-2 shadow-[0_12px_40px_rgba(0,0,0,0.5)] backdrop-blur-md">
        <a href="/" data-testid="nav-brand-logo" onClick={(e) => { e.preventDefault(); window.__lenis ? window.__lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: "smooth" }); }}>
          <Logo />
        </a>

        <nav className="hidden items-center gap-6 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.hash}
              href={l.hash}
              data-testid={l.testid}
              onClick={go(l.hash)}
              className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-t2 transition-colors hover:text-volt"
            >
              {l.label}
            </a>
          ))}
          <a href="/propuesta" data-testid="nav-proposal-button" className="btn-ghost-sm">
            <FileText className="h-3.5 w-3.5" />
            Propuesta
          </a>
          <a href={WA_DEFAULT} target="_blank" rel="noopener noreferrer" data-testid="nav-whatsapp-header-cta" className="btn-volt-sm">
            <MessageSquareText className="h-3.5 w-3.5" />
            WhatsApp
          </a>
        </nav>

        <button
          className="mr-2 rounded-full border border-line bg-surface p-2.5 text-t1 lg:hidden"
          data-testid="nav-mobile-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Abrir menú"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="mx-auto mt-3 max-w-6xl rounded-2xl border border-line bg-ink/95 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.6)] backdrop-blur-md lg:hidden">
          <div className="flex flex-col gap-4">
            {LINKS.map((l) => (
              <a key={l.hash} href={l.hash} data-testid={l.testid} onClick={go(l.hash)} className="font-display text-2xl font-extrabold uppercase text-t1 hover:text-volt">
                {l.label}
              </a>
            ))}
            <div className="flex flex-col gap-3 border-t border-line pt-4">
              <a href="/propuesta" data-testid="nav-proposal-button" className="btn-ghost-sm w-full">
                <FileText className="h-3.5 w-3.5" /> Propuesta Cartor Studios
              </a>
              <a href={WA_DEFAULT} target="_blank" rel="noopener noreferrer" data-testid="nav-whatsapp-header-cta" className="btn-volt-sm w-full">
                <MessageSquareText className="h-3.5 w-3.5" /> Pedir por WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
