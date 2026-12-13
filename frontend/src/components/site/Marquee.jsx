import Marquee from "react-fast-marquee";
import { Zap } from "lucide-react";
import { MARQUEE_ITEMS } from "@/data/site";

export default function Ticker() {
  return (
    <div className="border-y border-line bg-surface py-5" data-testid="services-marquee">
      <Marquee speed={35} gradient={false} direction="left">
        {MARQUEE_ITEMS.map((t) => (
          <span key={t} className="mx-8 flex items-center gap-8 whitespace-nowrap font-display text-xl font-extrabold uppercase tracking-wide text-t2 md:text-2xl">
            {t}
            <Zap className="h-4 w-4 text-volt" />
          </span>
        ))}
      </Marquee>
    </div>
  );
}
