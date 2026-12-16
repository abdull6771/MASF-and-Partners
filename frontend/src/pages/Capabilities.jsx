import { FileCheck2, Gauge, LineChart, Truck } from "lucide-react";
import CtaBand from "../components/CtaBand.jsx";
import PageHero from "../components/PageHero.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { equipment } from "../data/content.js";
import { container } from "../lib/styles.js";

const WORKFLOW = [
  {
    icon: Truck,
    title: "Mobilise",
    detail: "Agree the study area, sampling locations and measurements the client needs.",
  },
  {
    icon: Gauge,
    title: "Measure",
    detail: "Select the field instruments and record readings and site observations.",
  },
  {
    icon: LineChart,
    title: "Analyse",
    detail: "Draw on specialists in ecology, chemistry, air quality and other disciplines to interpret the findings.",
  },
  {
    icon: FileCheck2,
    title: "Report",
    detail: "Present the results, their implications for the site and recommended follow-up.",
  },
];

export default function Capabilities() {
  return (
    <>
      <PageHero
        eyebrow="Capabilities & equipment"
        title="Equipment for environmental fieldwork"
        lede="Our team measures air, water, noise and electromagnetic fields, and uses aerial surveys to document site conditions."
        motif="circuit"
        stat={{ value: String(equipment.length), label: "Company-owned instrument systems" }}
      />

      <section aria-labelledby="field-instruments" className="py-16 sm:py-20 lg:py-24">
        <div className={container}>
          <h2 id="field-instruments" tabIndex={-1} className="scroll-mt-28 text-balance font-display text-3xl font-bold tracking-tight text-brand-950 sm:text-4xl">
            Field instruments and their uses
          </h2>
          <p className="mt-3 text-sm text-slate-600">Equipment illustrations are based on the instruments in our company profile.</p>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3">
            {equipment.map((item, index) => (
              <Reveal as="li" key={item.name} delay={(index % 3) * 70} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <img
                  src={item.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="block aspect-[3/2] w-full border-b border-slate-100 bg-slate-50 object-cover"
                />
                <div className="p-5 sm:p-6">
                  <h3 className="text-balance font-display text-lg font-semibold leading-snug text-brand-950">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.spec}</p>
                  <p className="mt-3 text-sm leading-relaxed text-brand-800">{item.benefit}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-slate-50 py-16 sm:py-20 lg:py-24">
        <div className={container}>
          <SectionHeading
            eyebrow="Field to report"
            title="How a MASF study runs"
            center
          />
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW.map((step, index) => (
              <Reveal as="li" key={step.title} delay={index * 90} className="h-full">
                <div className="relative h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <span className="absolute right-5 top-4 font-display text-4xl font-bold text-brand-100" aria-hidden="true">
                    {index + 1}
                  </span>
                  <step.icon className="h-6 w-6 text-brand-600" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-base font-bold text-brand-950">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.detail}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <div className="h-16 sm:h-20" />
      <CtaBand
        title="Planning a field survey?"
        lede="Tell us what you need to measure, where the site is and when you need the results."
      />
    </>
  );
}
