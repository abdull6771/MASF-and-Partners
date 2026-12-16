import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "../data/content.js";

const featured = projects.filter((project) => project.featured);
const arrowButton = "inline-flex size-11 items-center justify-center rounded-full border border-brand-200 text-brand-950 transition hover:bg-brand-50 disabled:opacity-35 disabled:hover:bg-transparent";

export default function HomeProjectGallery() {
  const rail = useRef(null);
  const [canGoBack, setCanGoBack] = useState(false);
  const [canGoForward, setCanGoForward] = useState(false);

  useEffect(() => {
    const list = rail.current;
    function update() {
      setCanGoBack(list.scrollLeft > 2);
      setCanGoForward(list.scrollWidth - list.clientWidth - list.scrollLeft > 2);
    }
    update();
    const observer = new ResizeObserver(update);
    observer.observe(list);
    list.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      list.removeEventListener("scroll", update);
    };
  }, []);

  function advance(direction) {
    const list = rail.current;
    const [first, second] = list.children;
    if (second) list.scrollBy({ left: direction * (second.offsetLeft - first.offsetLeft) });
  }

  return (
    <section aria-labelledby="home-work-heading" className="home-editorial py-16 sm:py-24">
      <div className="home-split-heading">
        <p className="home-section-label">Our projects</p>
        <h2 id="home-work-heading" className="home-statement">
          Power and communications projects from Abuja and beyond.
        </h2>
      </div>
      <ul ref={rail} id="home-project-rail" aria-label="Selected projects"
        className="home-project-rail mt-9 grid grid-flow-col auto-cols-[86%] gap-3 overflow-x-auto pb-3 sm:auto-cols-[45%] sm:gap-4 lg:auto-cols-[30%]">
        <li className="flex min-h-64 snap-start flex-col items-start justify-between rounded-2xl bg-linear-to-br from-brand-100 via-brand-50 to-white p-6 sm:p-8">
          <div>
            <p className="font-display text-6xl font-medium leading-none tracking-[-0.06em] text-brand-950">{projects.length}</p>
            <p className="mt-3 text-lg text-brand-950">Projects in our portfolio</p>
          </div>
          <Link to="/projects" className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-950 py-1.5 pl-1.5 pr-5 text-sm font-semibold text-white hover:bg-brand-800">
            <span className="grid size-8 place-items-center rounded-full bg-accent-400 text-brand-950"><ArrowRight className="size-4" aria-hidden="true" /></span>
            View all projects
          </Link>
        </li>
        {featured.map((project) => (
          <li key={project.title} className="snap-start rounded-2xl bg-slate-50 p-6 sm:p-8">
            <article className="flex h-full flex-col">
              <p className="text-sm text-brand-700">{project.location} · {project.year}</p>
              <h3 className="mt-4 font-display text-xl font-semibold leading-tight tracking-tight text-brand-950">
                {project.id ? (
                  <Link to={`/projects#${project.id}`} className="rounded-sm hover:underline">
                    {project.title} <ArrowUpRight className="inline size-4" aria-hidden="true" />
                  </Link>
                ) : project.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{project.description}</p>
              {project.beforeIncorporation && <p className="mt-3 text-xs text-slate-600">Team experience before incorporation</p>}
              <p className="mt-auto pt-5"><span className="rounded-full bg-brand-100/75 px-3 py-1.5 text-xs font-medium text-brand-800">{project.category}</span></p>
            </article>
          </li>
        ))}
      </ul>
      {(canGoBack || canGoForward) && (
        <div className="mt-3 flex justify-end gap-2">
          <button type="button" aria-label="Previous project cards" aria-controls="home-project-rail" disabled={!canGoBack} onClick={() => advance(-1)} className={arrowButton}>
            <ArrowLeft className="size-4" aria-hidden="true" />
          </button>
          <button type="button" aria-label="Next project cards" aria-controls="home-project-rail" disabled={!canGoForward} onClick={() => advance(1)} className={arrowButton}>
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}
