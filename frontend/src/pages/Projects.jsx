import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Info } from "lucide-react";
import CtaBand from "../components/CtaBand.jsx";
import PageHero from "../components/PageHero.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import Reveal from "../components/Reveal.jsx";
import { projectApprovals, projectCategories, projects, projectsNote } from "../data/content.js";
import { container } from "../lib/styles.js";

const ALL = "All projects";

export default function Projects() {
  const [filter, setFilter] = useState(ALL);
  const filters = [ALL, ...projectCategories];

  const visibleProjects = useMemo(
    () => (filter === ALL ? projects : projects.filter((project) => project.category === filter)),
    [filter]
  );

  return (
    <>
      <PageHero
        eyebrow="Track record"
        title="Selected engineering projects"
        lede="In October 2026, NEMSA certified a hotel power installation by MASF in Lugbe, Abuja. Explore this project and earlier work in power, communications and security."
        motif="catenary"
        stat={{ value: "100 kVA", label: "Transformer at the Lugbe hotel" }}
      />

      <section className="py-14 sm:py-16 lg:py-20">
        <div className={container}>
          <h2 className="sr-only">Project portfolio</h2>
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2.5"
          >
            {filters.map((category) => {
              const active = filter === category;
              const count =
                category === ALL
                  ? projects.length
                  : projects.filter((project) => project.category === category).length;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(category)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition ${
                    active
                      ? "border-brand-800 bg-brand-800 text-white"
                      : "border-slate-300 bg-white text-slate-600 hover:border-brand-400 hover:text-brand-800"
                  }`}
                >
                  {category}
                  <span
                    className={`rounded-full px-1.5 text-xs font-bold ${
                      active ? "bg-white/20 text-white" : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="sr-only" role="status">
            Showing {visibleProjects.length} {visibleProjects.length === 1 ? "project" : "projects"}.
          </p>
          <ul className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {visibleProjects.map((project, index) => (
              <Reveal as="li" key={project.title} delay={(index % 3) * 60} className="h-full">
                <ProjectCard project={project} id={project.id} />
              </Reveal>
            ))}
          </ul>

          <p className="mt-8 flex max-w-3xl items-start gap-2.5 text-xs leading-relaxed text-slate-500">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" aria-hidden="true" />
            {projectsNote}
          </p>

          <section className="mt-14 border-t border-slate-200 pt-8" aria-labelledby="project-approvals">
            <h2 id="project-approvals" className="font-display text-2xl font-bold text-brand-950">
              Provisional project approvals
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600">
              Abuja Electricity Distribution Company (AEDC) granted provisional approval for these
              proposals. Confirmation of subsequent installation or commissioning requires a separate record.
            </p>
            <ul className="mt-5 divide-y divide-slate-200">
              {projectApprovals.map(({ scope, location, issued }) => (
                <li key={scope} className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-semibold text-brand-950">{scope}</p>
                    <p className="text-sm text-slate-600">{location}</p>
                  </div>
                  <p className="text-sm text-slate-600">Issued {issued}</p>
                </li>
              ))}
            </ul>
          </section>

          <Reveal className="mt-12">
            <div className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-brand-200 bg-brand-50/70 px-6 py-6 sm:flex-row sm:items-center sm:px-8">
              <p className="max-w-xl text-sm leading-relaxed text-brand-900">
                Planning an environmental study? Explore the instruments available for
                air-quality monitoring, water testing, noise and electromagnetic-field surveys.
              </p>
              <Link
                to="/capabilities"
                className="inline-flex shrink-0 items-center gap-1 rounded-sm text-sm font-semibold text-brand-700 transition hover:text-brand-900"
              >
                Explore capabilities
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Planning a project like these?"
        lede="Share the location, scope and timing of your project so our team can discuss the work with you."
      />
    </>
  );
}
