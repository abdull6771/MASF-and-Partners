import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

/** Closing call-to-action band, shared across pages. */
export default function CtaBand({
  title = "Have a project or tender in view?",
  lede = "Tell us what you are planning. We will respond with a clear scope, a realistic programme and the compliance documentation your procurement process requires.",
}) {
  return (
    <section className="on-dark relative isolate mx-3 mb-3 grid min-h-[27rem] items-end overflow-hidden rounded-[1.5rem] bg-brand-950 px-6 pb-10 pt-20 text-center text-white sm:mx-5 sm:mb-5 sm:min-h-[32rem] sm:rounded-[2rem] sm:px-10 sm:pb-14 lg:min-h-[37rem] lg:pb-16">
      <img
        src="/visuals/fieldwork.webp"
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-brand-950/30 via-brand-950/65 to-brand-950/90" />
      <div className="mx-auto w-full max-w-3xl">
        <h2 className="mx-auto max-w-[20ch] text-balance font-display text-[clamp(2.3rem,5vw,4.85rem)] font-medium leading-[1.04] tracking-[-0.05em]">{title}</h2>
        <p className="mx-auto mt-4 max-w-[58ch] text-pretty text-sm leading-relaxed text-white/95 sm:text-base">{lede}</p>
        <div className="mt-7 flex flex-col items-center gap-3">
          <Link to="/contact#brief" className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-white py-1.5 pl-1.5 pr-5 text-sm font-semibold text-brand-950 transition-colors hover:bg-brand-50">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-accent-400 text-brand-950">
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none" aria-hidden="true" />
            </span>
            Request a consultation
          </Link>
          <Link to="/about" className="rounded-sm px-2 py-1.5 text-sm text-brand-100 underline decoration-white/60 underline-offset-4 hover:text-white">
            About the firm
          </Link>
        </div>
      </div>
    </section>
  );
}
