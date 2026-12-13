import Logo from "@/components/Logo";
import { WA_DEFAULT, scrollToSection } from "@/data/site";

export default function Footer() {
  const links = [
    { hash: "#servicios", label: "Servicios" },
    { hash: "#trabajos", label: "Trabajos" },
    { hash: "#cobertura", label: "Cobertura" },
    { hash: "#contacto", label: "Contacto" },
  ];

  return (
    <footer className="border-t border-line bg-ink">
      <div className="hazard w-full" />
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-8">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
          <Logo />
          <nav className="flex flex-wrap items-center gap-6">
            {links.map((l) => (
              <a
                key={l.hash}
                href={l.hash}
                data-testid={`footer-${l.hash.slice(1)}-link`}
                onClick={(e) => { e.preventDefault(); scrollToSection(l.hash); }}
                className="font-mono text-[11px] uppercase tracking-[0.2em] text-t2 transition-colors hover:text-volt"
              >
                {l.label}
              </a>
            ))}
            <a href={WA_DEFAULT} target="_blank" rel="noopener noreferrer" className="font-mono text-[11px] uppercase tracking-[0.2em] text-volt hover:text-volth">
              WhatsApp
            </a>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-8 font-mono text-[10px] uppercase tracking-[0.18em] text-t3 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Héctor — Electricista Matriculado & Aire Acondicionado · Don Torcuato</p>
          <p className="flex flex-wrap items-center gap-4">
            <span>Demo por <a href="/propuesta" data-testid="footer-proposal-link" className="text-cy hover:text-volt">Cartor Studios</a> — fotos de referencia</span>
            <a href="/panel" data-testid="footer-panel-link" className="text-t2 underline-offset-4 hover:text-volt hover:underline">Panel de consultas</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
