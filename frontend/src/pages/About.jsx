import { Award, CalendarDays, Download, MapPin, Target, Telescope, Users } from "lucide-react";
import CtaBand from "../components/CtaBand.jsx";
import PageHero from "../components/PageHero.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { boardMembers, company, coreValues, credentials, mission, vision } from "../data/content.js";
import { card, container, eyebrow } from "../lib/styles.js";
import "./management.css";

const FACTS = [
  { icon: CalendarDays, label: "Incorporated", value: "23 December 2013 (CAC)" },
  { icon: Award, label: "Registration", value: company.rc },
  { icon: MapPin, label: "Headquarters", value: "Wuse II, Abuja, FCT" },
  { icon: Users, label: "Abuja team", value: "33 technical and support staff" },
];

function Story() {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className={`${container} grid gap-12 lg:grid-cols-[1.2fr_0.8fr]`}>
        <Reveal>
          <p className={eyebrow}>Our story</p>
          <h2 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-brand-950 sm:text-4xl">
            Environmental science and engineering in Abuja
          </h2>
          <div className="mt-6 space-y-5 text-base leading-relaxed text-slate-600">
            <p>
              MASF &amp; Partners Limited was incorporated on 23 December 2013. From Wuse II,
              Abuja, we provide environmental consultancy, electrical and mechanical engineering,
              communications and safety services.
            </p>
            <p>
              Our Abuja team includes electrical, mechanical and civil engineers, communications
              technologists and twelve electricians. Our environmental panel draws on fourteen
              specialists in fields including ecology, water and soil science, air quality,
              health and socio-economics.
            </p>
            <p>
              Clients can engage the team for an individual study or installation, or for a
              brief spanning several disciplines. In Lugbe, for example, our work on a hotel's
              transformer installation was inspected in October 2026.
            </p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-7">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-brand-700">
              Company facts
            </h3>
            <ul className="mt-5 divide-y divide-slate-200">
              {FACTS.map((fact) => (
                <li key={fact.label} className="flex items-start gap-3.5 py-3.5 first:pt-0 last:pb-0">
                  <fact.icon className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" aria-hidden="true" />
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
                      {fact.label}
                    </span>
                    <span className="mt-0.5 block text-sm font-semibold text-brand-950">{fact.value}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const portraitPaths = new Set(Object.keys(import.meta.glob("/public/team/*.jpg")));

function ManagementGroup({ title, members }) {
  return (
    <div className="mt-12 sm:mt-16">
      <h3 className="text-lg font-medium text-brand-950 sm:text-xl">{title}</h3>
      <ul className="management-profiles">
        {members.map(({ name, portrait, initials, role, credentials }) => (
          <li key={name}>
            <div className="management-portrait" aria-hidden="true">
              {initials}
              {portraitPaths.has(`/public/team/${portrait}`) && (
                <img src={`/team/${portrait}`} alt="" width="112" height="112" loading="lazy" />
              )}
            </div>
            <h4 className="mt-4 font-display text-base font-semibold text-brand-950">{name}</h4>
            <p className="mt-1 text-sm leading-snug text-brand-900">{role}</p>
            {credentials && <p className="mt-2 text-xs text-slate-600">{credentials}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}

function BoardOfDirectors() {
  return (
    <section id="board-of-directors" aria-labelledby="board-title" className="management-section scroll-mt-24 py-14 text-center sm:py-20">
      <div className={container}>
        <h2 id="board-title" className="font-display text-4xl font-semibold tracking-tight text-brand-950 sm:text-5xl">
          Management
        </h2>
        <ManagementGroup title="Board officers" members={boardMembers.filter(member => member.role !== "Director")} />
        <ManagementGroup title="Board of Directors" members={boardMembers.filter(member => member.role === "Director")} />
      </div>
    </section>
  );
}

function CompanyRecords() {
  return (
    <section id="company-records" aria-labelledby="records-title" className="scroll-mt-20 border-t border-slate-200 py-14 sm:py-16">
      <div className={container}>
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <h2 id="records-title" className="font-display text-2xl font-bold text-brand-950 sm:text-3xl">
              Registrations and clearance dates
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600">
              These dates are taken from our company records. Contact our Abuja office for the documents required for a tender.
            </p>
          </div>
          <a href={company.profilePdf} download className="inline-flex items-center gap-2 rounded-full border border-brand-300 px-5 py-2.5 text-sm font-semibold text-brand-800 hover:bg-brand-50">
            <Download className="h-4 w-4" aria-hidden="true" /> Company profile (PDF)
          </a>
        </div>
        <dl className="mt-7 grid gap-x-12 sm:grid-cols-2">
          {credentials.map((record) => (
            <div key={record.name} className="border-t border-slate-200 py-4">
              <dt className="font-display font-semibold text-brand-950">{record.name}</dt>
              <dd className="mt-1 text-sm text-slate-600">{record.issuer}</dd>
              <dd className="mt-1 text-sm font-medium text-brand-800">{record.status}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function VisionMissionValues() {
  return (
    <section className="bg-slate-50 py-16 sm:py-20 lg:py-24">
      <div className={container}>
        <SectionHeading
          eyebrow="Direction"
          title="Vision, mission and the values behind both"
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Reveal className="h-full">
            <div className={`${card} h-full`}>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-800 text-white">
                <Telescope className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-xl font-bold text-brand-950">Our vision</h3>
              <p className="mt-3 text-base leading-relaxed text-slate-600">{vision}</p>
            </div>
          </Reveal>
          <Reveal delay={100} className="h-full">
            <div className={`${card} h-full`}>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-800 text-white">
                <Target className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-xl font-bold text-brand-950">Our mission</h3>
              <ul className="mt-3 space-y-2.5">
                {mission.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-base leading-relaxed text-slate-600">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-400" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {coreValues.map((value, index) => (
            <Reveal key={value.name} delay={index * 80} className="h-full">
              <div className={`${card} h-full`}>
                <value.icon className="h-6 w-6 text-brand-600" aria-hidden="true" />
                <h3 className="mt-4 font-display text-base font-bold text-brand-950">{value.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{value.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About MASF & Partners"
        title="Two disciplines. One accountable firm."
        lede="Our engineers, environmental specialists and field crews work together on studies and installations for public and private clients."
        motif="topo"
        stat={{ value: "2013", label: "Established in Abuja · RC 1161410" }}
      />
      <Story />
      <BoardOfDirectors />
      <CompanyRecords />
      <VisionMissionValues />
      <CtaBand />
    </>
  );
}
