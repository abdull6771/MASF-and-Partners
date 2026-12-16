import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import AnimatedNumber from "../components/AnimatedNumber.jsx";
import CertStrip from "../components/CertStrip.jsx";
import CtaBand from "../components/CtaBand.jsx";
import HomeProjectGallery from "../components/HomeProjectGallery.jsx";
import HomeServices from "../components/HomeServices.jsx";
import { equipment, stats, testimonials } from "../data/content.js";
import "./home.css";

function Hero() {
  return (
    <section aria-labelledby="home-title" className="home-landscape on-dark">
      <img src="/visuals/substation-inspection.webp" alt="" fetchPriority="high" className="home-landscape-image" />
      <div className="home-landscape-shade" />
      <div className="rise-in relative mx-auto max-w-5xl px-5 text-center text-white">
        <h1 id="home-title" className="home-title">
          <span className="block">Power delivered.</span>
          <span className="block">Environments protected.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-balance text-base leading-relaxed text-white sm:mt-7 sm:text-xl">
          Environmental consultancy, power engineering and communications systems from Abuja, Nigeria.
        </p>
        <Link to="/contact#brief" className="home-consult">
          <span><ArrowRight className="size-5" aria-hidden="true" /></span>
          Request a consultation
        </Link>
      </div>
    </section>
  );
}

function About() {
  return (
    <section aria-labelledby="home-about-heading" className="home-editorial py-16 sm:py-24">
      <div className="home-split-heading">
        <div>
          <p className="home-section-label">About MASF</p>
          <Link to="/about#company-records" className="mt-2 inline-flex items-center gap-1 rounded-sm text-sm text-brand-700 hover:underline">
            Company credentials <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <h2 id="home-about-heading" className="home-statement">
          Our engineers and environmental specialists work together to study sites, install power and connect buildings.
        </h2>
      </div>
      <dl className="mt-11 grid grid-cols-2 gap-x-6 gap-y-9 sm:mt-16 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col">
            <dt className="mt-3 text-base font-semibold leading-tight text-brand-950 sm:text-lg">{stat.label}</dt>
            <dd className="order-first font-display text-5xl font-medium leading-none tracking-[-0.06em] text-brand-950 sm:text-6xl lg:text-7xl">
              <AnimatedNumber value={stat.value} />
            </dd>
            <dd className="mt-2 max-w-52 text-sm leading-relaxed text-slate-600">{stat.detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function FieldEquipment() {
  const previews = equipment.slice(0, 3);
  return (
    <section aria-labelledby="home-fleet-heading" className="home-editorial border-t border-brand-100 py-14 sm:py-20">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-14">
        <div>
          <p className="home-section-label">Field equipment</p>
          <h2 id="home-fleet-heading" className="mt-4 text-balance font-display text-3xl font-medium leading-tight tracking-tight text-brand-950 sm:text-4xl">
            The instruments behind our field studies
          </h2>
          <p className="mt-4 max-w-lg leading-relaxed text-slate-600">
            Explore the equipment our team uses for air and water testing, site surveys and environmental monitoring.
          </p>
          <Link to="/capabilities#field-instruments" className="mt-5 inline-flex items-center gap-2 rounded-sm font-semibold text-brand-800 hover:underline">
            Explore all {equipment.length} instruments <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <ul className="grid grid-cols-3 gap-2 sm:gap-3">
          {previews.map((item) => (
            <li key={item.name}>
              <img src={item.image} alt={item.name} width="960" height="640" loading="lazy" decoding="async"
                className="aspect-[3/2] w-full rounded-xl object-cover sm:rounded-2xl" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Testimonials() {
  if (!testimonials.length) return null;
  return (
    <section className="home-editorial pb-16" aria-label="Client testimonials">
      <p className="home-section-label">What clients say</p>
      <ul className="mt-6 grid gap-4 md:grid-cols-2">
        {testimonials.map((quote) => (
          <li key={quote.name} className="rounded-2xl bg-brand-50 p-7">
            <figure>
              <blockquote className="text-lg text-brand-950">“{quote.quote}”</blockquote>
              <figcaption className="mt-4 text-sm text-slate-600">
                {[quote.name, quote.role, quote.organization].filter(Boolean).join(", ")}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <HomeServices />
      <HomeProjectGallery />
      <FieldEquipment />
      <Testimonials />
      <CtaBand
        title="What are you planning?"
        lede="Tell our Abuja team about your site, your scope and the outcome you need."
      />
      <CertStrip />
    </>
  );
}
