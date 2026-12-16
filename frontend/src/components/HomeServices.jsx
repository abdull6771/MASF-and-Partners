import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { pillars } from "../data/content.js";
import "./home-services.css";

export default function HomeServices() {
  return (
    <section aria-labelledby="home-services-title" className="home-services">
      <div className="home-services-header">
        <h2 id="home-services-title">Our services</h2>
        <Link to="/services" className="home-services-all">
          View all services <ArrowRight aria-hidden="true" size={18} />
        </Link>
      </div>
      <ul className="home-services-grid">
        {pillars.map(({ id, title, summary, image }) => (
          <li key={id} data-discipline={id} className={id === "environmental" ? "service-feature" : "service-row"}>
            <Link to={`/services#${id}`} aria-labelledby={`home-pillar-${id}`} className="home-service-link">
              <div className="service-photo">
                <img src={image} alt="" loading="lazy" decoding="async" />
              </div>
              <div className="service-copy">
                <h3 id={`home-pillar-${id}`}>{title}</h3>
                <p>{summary}</p>
              </div>
              <span className="service-arrow" aria-hidden="true"><ArrowUpRight size={19} /></span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
