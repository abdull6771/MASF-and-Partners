import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Check, Mail, Menu, Phone, X } from "lucide-react";
import { company } from "../data/content.js";
import "./site-header.css";

const NAV_ITEMS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/capabilities", label: "Capabilities" },
  { to: "/contact", label: "Contact" },
];

function BrandDisc() {
  return (
    <span className="nav-brand-disc">
      <img src="/apple-touch-icon.png" width="44" height="44" alt="" />
    </span>
  );
}

function CopyEmail() {
  const [state, setState] = useState("idle");
  const composeLink = useRef(null);
  const button = useRef(null);

  useEffect(() => {
    if (state === "compose") composeLink.current?.focus();
    if (state !== "copied") return;
    const timer = window.setTimeout(() => setState("idle"), 1800);
    return () => window.clearTimeout(timer);
  }, [state]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(company.email);
      setState("copied");
    } catch {
      setState("compose");
    }
  }

  return (
    <div className="nav-email-wrap">
      <button type="button" ref={button} className="nav-email" data-state={state}
        aria-label="Copy email address" onClick={copy} hidden={state === "compose"}>
        <span className="nav-email-window" aria-hidden="true">
          <span className="nav-email-track">
            <span><Mail size={15} />Copy email</span>
            <span>Copy address</span>
            <span><Check className="nav-copy-check" size={18} strokeWidth={2.8} />Copied</span>
          </span>
        </span>
      </button>
      {state === "compose" && (
        <a className="nav-email" ref={composeLink} href={`mailto:${company.email}`}
          onBlur={() => setState("idle")}
          onKeyDown={e => {
            if (e.key === "Escape") {
              setState("idle");
              requestAnimationFrame(() => button.current?.focus());
            }
          }}>Open email app</a>
      )}
      <span role="status" className="sr-only">
        {state === "copied" && "Email address copied."}
        {state === "compose" && "Copy unavailable. You can open your email app instead."}
      </span>
    </div>
  );
}

function MobileMenu({ panelRef, onClose }) {
  return (
    <div className="nav-dialog" id="mobile-menu" role="dialog" aria-modal="true"
      aria-label="Site navigation" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="nav-dialog-card on-dark" ref={panelRef}>
        <div className="flex items-center justify-between">
          <BrandDisc />
          <button type="button" className="nav-menu-toggle" onClick={onClose} aria-label="Close menu">
            <X size={21} aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Primary mobile" className="nav-menu-links">
          {NAV_ITEMS.map(({ to, label }) => (
            <NavLink key={to} end={to === "/"} to={to} onClick={onClose}>{label}</NavLink>
          ))}
        </nav>
        <Link to="/contact#brief" onClick={onClose} className="nav-consult">Request a consultation</Link>
        <a href={company.phones[0].href} className="nav-phone">
          <Phone size={15} aria-hidden="true" /> {company.phones[0].display}
        </a>
      </div>
    </div>
  );
}

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef(null);
  const toggleRef = useRef(null);
  const location = useLocation();

  useEffect(() => { setOpen(false); }, [location.key]);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const toggle = toggleRef.current;
    panel.querySelector("button")?.focus();
    const desktop = window.matchMedia("(min-width: 60rem)");
    function closeOnDesktop() {
      if (desktop.matches) setOpen(false);
    }
    function onKeyDown(event) {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const focusables = panel.querySelectorAll("a[href], button");
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    desktop.addEventListener("change", closeOnDesktop);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      desktop.removeEventListener("change", closeOnDesktop);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      if (!desktop.matches) toggle?.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <header className="site-nav on-dark">
      <Link to="/" className="nav-brand" aria-label="MASF & Partners Limited — home"><BrandDisc /></Link>
      <nav className="nav-desktop-links" aria-label="Primary">
        {NAV_ITEMS.map(({ to, label }) => (
          <NavLink key={to} to={to} end={to === "/"} className="nav-link" aria-label={label}>
            <span className="nav-label-window" aria-hidden="true">
              <span className="nav-label" data-label={label}>{label}</span>
            </span>
          </NavLink>
        ))}
      </nav>
      <CopyEmail />
      <button type="button" ref={toggleRef} className="nav-menu-toggle" aria-label="Open menu"
        aria-expanded={open} aria-controls={open ? "mobile-menu" : undefined} onClick={() => setOpen(true)}>
        <Menu size={21} aria-hidden="true" />
      </button>
      {open && createPortal(<MobileMenu panelRef={panelRef} onClose={() => setOpen(false)} />, document.body)}
    </header>
  );
}
