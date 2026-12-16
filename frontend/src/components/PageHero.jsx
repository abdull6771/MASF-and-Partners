import { CatenaryLines, CircuitGrid, TopoLines } from "./Motifs.jsx";

const MOTIFS = {
  topo: TopoLines,
  circuit: CircuitGrid,
  catenary: CatenaryLines,
};

export default function PageHero({ eyebrow, title, lede, motif = "topo", stat, children }) {
  const Motif = MOTIFS[motif] ?? TopoLines;
  return (
    <section className="on-dark relative isolate mx-3 mt-3 overflow-hidden rounded-[1.5rem] bg-linear-to-br from-brand-950 via-brand-900 to-brand-700 text-white sm:mx-5 sm:mt-5 sm:rounded-[2rem]">
      <Motif className={`pointer-events-none absolute -z-10 text-brand-200/15 ${
        motif === "catenary" ? "inset-x-0 bottom-0 h-36 w-full" : "-bottom-28 -right-24 h-[32rem] w-[32rem]"
      }`} />
      <div className="mx-auto max-w-7xl px-6 pb-12 pt-28 sm:px-10 sm:pb-14 sm:pt-32 lg:px-14 lg:pb-20 lg:pt-40">
        <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(11rem,0.27fr)] lg:gap-12">
          <div>
            {eyebrow && (
              <p className="rise-in text-sm font-medium text-brand-200">{eyebrow}</p>
            )}
            <h1
              className="rise-in mt-4 max-w-[19ch] text-balance font-display text-[clamp(2.3rem,5.3vw,5.15rem)] font-medium leading-[1.03] tracking-[-0.055em]"
              style={{ animationDelay: "90ms" }}
            >
              {title}
            </h1>
            {lede && (
              <p
                className="rise-in mt-5 max-w-[64ch] text-base leading-relaxed text-brand-100 sm:text-lg"
                style={{ animationDelay: "180ms" }}
              >
                {lede}
              </p>
            )}
            {children}
          </div>
          {stat && (
            <div className="rise-in flex items-center gap-4 border-t border-white/25 pt-4 lg:block lg:border-l lg:border-t-0 lg:px-6 lg:py-1" style={{ animationDelay: "260ms" }}>
              <p className="shrink-0 whitespace-nowrap font-display text-3xl font-medium leading-none tracking-[-0.05em] text-brand-200 lg:text-[clamp(2.3rem,4vw,3.8rem)]">{stat.value}</p>
              <p className="max-w-[18rem] text-sm leading-snug text-brand-100 lg:mt-3">{stat.label}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
