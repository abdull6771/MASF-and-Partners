import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

const slides = [
  {
    image: "substation-inspection.webp", focus: "6%", wideFocus: "35%",
    context: "Related project · 2026", title: "Hotel power installation in Lugbe",
    to: "/projects#abuja-transformer-2026",
  },
  {
    image: "hotel-intercom.webp", focus: "90%", wideFocus: "65%",
    context: "Related project · 2015", title: "Safara Motel’s 40-extension intercom",
    to: "/projects#safara-motel-intercom",
  },
  {
    image: "water-monitoring.webp", focus: "86%", wideFocus: "60%",
    context: "Environmental services", title: "Water-quality monitoring",
    to: "/capabilities#field-instruments",
  },
  {
    image: "overhead-distribution.webp", focus: "10%", wideFocus: "50%",
    context: "Before incorporation · 2006", title: "Overhead power line in Kuje",
    to: "/projects#kuje-overhead-line",
  },
];

const reducedMotion = "(prefers-reduced-motion: reduce)";
const intervalMs = 7000;

export default function HomeHero() {
  const hero = useRef(null);
  const frames = useRef([]);
  const [selected, setSelected] = useState(0);
  const [visible, setVisible] = useState(0);
  const [playing, setPlaying] = useState(() => !window.matchMedia(reducedMotion).matches);
  const slide = slides[visible];

  useEffect(() => {
    const preference = window.matchMedia(reducedMotion);
    const onChange = () => { if (preference.matches) setPlaying(false); };
    preference.addEventListener("change", onChange);
    return () => preference.removeEventListener("change", onChange);
  }, []);

  // Keep the previous photograph on screen while a slow connection loads the next.
  useEffect(() => {
    const frame = frames.current[selected];
    const showFrame = () => setVisible(selected);
    if (frame.complete && frame.naturalWidth) {
      showFrame();
      return;
    }
    frame.addEventListener("load", showFrame);
    return () => frame.removeEventListener("load", showFrame);
  }, [selected]);

  useEffect(() => {
    if (!playing) return;
    let timer;
    let inView = false;
    function syncTimer() {
      window.clearInterval(timer);
      if (inView && !document.hidden) {
        timer = window.setInterval(() => setSelected(i => (i + 1) % slides.length), intervalMs);
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      syncTimer();
    });
    observer.observe(hero.current);
    document.addEventListener("visibilitychange", syncTimer);
    return () => {
      window.clearInterval(timer);
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncTimer);
    };
  }, [playing]);

  function step(direction) {
    setPlaying(false);
    setSelected(i => (i + direction + slides.length) % slides.length);
  }

  return (
    <section ref={hero} aria-labelledby="home-title" aria-roledescription="carousel"
      className="home-landscape on-dark"
      onFocusCapture={event => { if (!event.target.closest("[data-playback]")) setPlaying(false); }}>
      {slides.map(({ image, focus, wideFocus }, i) => (
        <img key={image} ref={el => { frames.current[i] = el; }}
          src={`/visuals/${image}`} alt="" fetchPriority={i === 0 ? "high" : "low"}
          decoding="async" className="home-landscape-image" data-visible={i === visible}
          style={{ "--slide-focus": focus, "--slide-wide-focus": wideFocus }} />
      ))}
      <div className="home-landscape-shade" />
      <div className="rise-in relative mx-auto max-w-5xl self-center px-5 py-9 text-center text-white">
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
      <div className="home-slide-footer">
        <div aria-live={playing ? "off" : "polite"} aria-atomic="true" className="home-slide-caption min-w-0">
          <p className="text-xs leading-relaxed text-brand-100">Illustration · {slide.context}</p>
          <Link to={slide.to} className="mt-1 inline-flex items-center gap-1.5 rounded-sm font-display font-semibold hover:underline">
            {slide.title}<ArrowUpRight className="size-4 shrink-0 text-accent-300" aria-hidden="true" />
          </Link>
        </div>
        <div role="group" aria-label="Slideshow controls" className="home-slide-controls">
          <button type="button" data-playback="" onClick={() => setPlaying(value => !value)}
            aria-label={playing ? "Pause slideshow" : "Play slideshow"}>
            {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
          </button>
          <button type="button" aria-label="Previous slide" onClick={() => step(-1)}><ChevronLeft aria-hidden="true" /></button>
          <span aria-label={`Slide ${visible + 1} of ${slides.length}`} className="px-1 text-xs font-semibold tabular-nums">
            {visible + 1} / {slides.length}
          </span>
          <button type="button" aria-label="Next slide" onClick={() => step(1)}><ChevronRight aria-hidden="true" /></button>
        </div>
      </div>
    </section>
  );
}
