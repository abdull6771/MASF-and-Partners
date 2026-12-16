import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Minus, Plus } from "lucide-react";
import { pillars } from "../data/content.js";

const topics = [
  { label: "Impact assessments", pillar: "environmental" },
  { label: "Transformers", pillar: "power" },
  { label: "Wireless broadband", pillar: "ict" },
  { label: "CCTV systems", pillar: "safety" },
  { label: "Water treatment", pillar: "environmental" },
];

export default function HomeServices() {
  const [expanded, setExpanded] = useState(pillars[0].id);

  return (
    <section
      aria-labelledby="home-services-title"
      className="on-dark relative isolate mx-3 my-4 max-w-[1560px] overflow-hidden rounded-[1.75rem] bg-brand-900 px-6 py-10 text-white sm:mx-5 sm:my-5 sm:rounded-[2rem] sm:px-10 sm:py-14 lg:px-12 lg:py-20 min-[1600px]:mx-auto"
      style={{
        backgroundImage: [
          "radial-gradient(ellipse at 0% 0%, color-mix(in srgb, var(--color-brand-200) 51%, var(--color-brand-900)), transparent 42%)",
          "radial-gradient(ellipse at 102% 102%, color-mix(in srgb, var(--color-brand-200) 49%, var(--color-sea-900)), transparent 47%)",
          "linear-gradient(115deg, var(--color-brand-900), var(--color-brand-800) 54%, var(--color-sea-900))",
        ].join(", "),
      }}
    >
      <div className="grid gap-8 lg:grid-cols-[0.46fr_1fr] lg:gap-14 xl:gap-20">
        <div className="flex flex-wrap items-center justify-between gap-3 lg:block">
          <p className="font-serif text-2xl leading-none tracking-tight text-white sm:text-[1.7rem]">
            Our services
          </p>
          <Link
            to="/services"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white py-1 pr-4 pl-1.5 text-sm font-semibold text-brand-950 motion-safe:transition-colors hover:bg-accent-100 lg:mt-7"
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-accent-400 text-brand-950">
              <ArrowRight aria-hidden="true" className="size-4" />
            </span>
            View all services
          </Link>
        </div>
        <div className="min-w-0">
          <h2
            id="home-services-title"
            className="max-w-[18ch] text-balance font-display text-[clamp(2rem,3.6vw,3.625rem)] leading-[1.08] font-medium tracking-[-0.046em]"
          >
            Find the right service for your project
          </h2>
          <ul aria-label="Service topics" className="mt-6 flex max-w-[35rem] flex-wrap gap-2">
            {topics.map((topic) => (
              <li key={topic.label}>
                <Link
                  to={`/services#${topic.pillar}`}
                  className="inline-flex min-h-10 items-center rounded-full bg-brand-950/40 px-3.5 py-2 text-[0.825rem] font-medium text-white motion-safe:transition-colors hover:bg-brand-950/75 sm:px-4 sm:text-sm"
                >
                  {topic.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-9 border-b border-white/25 sm:mt-12">
            {pillars.map((pillar) => {
              const open = expanded === pillar.id;
              const buttonId = `home-service-toggle-${pillar.id}`;
              const panelId = `home-service-description-${pillar.id}`;
              const ToggleIcon = open ? Minus : Plus;
              return (
                <li
                  key={pillar.id}
                  className="relative grid min-h-[4.5rem] items-start border-t border-white/25 py-5 pr-14 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] sm:gap-x-6 sm:py-6"
                >
                  <h3 className={open ? "" : "sm:col-span-2"}>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => setExpanded(open ? null : pillar.id)}
                      className="group cursor-pointer rounded-sm text-left font-display text-[1.2rem] leading-tight font-medium tracking-[-0.035em] after:absolute after:inset-0 sm:text-[1.42rem]"
                    >
                      {pillar.title}
                      <span className="absolute top-4 right-0 grid size-10 place-items-center rounded-full bg-white text-brand-950 motion-safe:transition-colors group-hover:bg-accent-300 sm:top-5">
                        <ToggleIcon aria-hidden="true" className="size-4" />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    hidden={!open}
                    className="mt-3 text-sm leading-relaxed text-white sm:mt-0"
                  >
                    <p>{pillar.summary}</p>
                    <Link
                      to={`/services#${pillar.id}`}
                      className="relative z-10 mt-1 inline-flex min-h-9 items-center gap-1.5 rounded-sm font-semibold text-accent-200 hover:underline"
                    >
                      Explore services<span className="sr-only"> in {pillar.title}</span>
                      <ArrowRight aria-hidden="true" className="size-3.5" />
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
