"use client";

import { useState } from "react";
import Image from "next/image";
import thermexLogo from "./images/thermex-logo-white.svg";
import thermexFooterLogo from "./images/thermex-logo-white1.svg";
import hvacImage from "./images/hvac.jpeg";
import mepImage from "./images/MEP.jpeg";

const Arrow = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <path
      d="M4 10h11M11 5l5 5-5 5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ServiceIcon = ({ type }: { type: string }) => (
  <svg viewBox="0 0 32 32" aria-hidden="true">
    {type === "heat" && (
      <>
        <path d="M16 27c5 0 9-4 9-9 0-3-1.5-5.5-4-8-1-1-1.5-3-1-5-4 3-6 6-6 10 0 3 1 5 3 7-4-1-7-4-7-8" />
        <path d="M17 27c-3-3-3-7 1-11 1 4 4 6 4 10" />
      </>
    )}
    {type === "air" && (
      <>
        <circle cx="16" cy="16" r="3" />
        <path d="M16 13c-1-5 2-8 6-7 4 1 3 6-1 7l-5 3M18 18c5 1 6 5 3 8-3 3-7 0-6-4l1-5M13 17c-4-3-8-1-9 3-1 4 4 6 7 3l3-4" />
      </>
    )}
    {type === "water" && <path d="M16 3S8 13 8 20a8 8 0 0 0 16 0C24 13 16 3 16 3Zm-5 17c0 3 2 5 5 5" />}
    {type === "electric" && <path d="M18 2 8 18h7l-1 12 10-17h-7l1-11Z" />}
  </svg>
);

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="site-header">
        <div className="container nav-wrap">
          <a className="brand" href="#top" aria-label="Thermex Engineering home">
            <Image
              src={thermexLogo}
              alt="Thermex Engineering"
              className="brand-logo"
              priority
            />
          </a>
          <button
            className="menu-button"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span />
            <span />
            <span />
          </button>
          <nav
            className={menuOpen ? "nav-links open" : "nav-links"}
            aria-label="Main navigation"
          >
            <a href="#about" onClick={() => setMenuOpen(false)}>
              About
            </a>
            <a href="#services" onClick={() => setMenuOpen(false)}>
              Services
            </a>
            <a href="#sectors" onClick={() => setMenuOpen(false)}>
              Sectors
            </a>
            <a href="#process" onClick={() => setMenuOpen(false)}>
              How we work
            </a>
            <a
              className="nav-cta"
              href="#contact"
              onClick={() => setMenuOpen(false)}
            >
              Talk to an engineer <Arrow />
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-grid" />
          <div className="container hero-inner">
            <div className="hero-copy">
              <div className="eyebrow">
                <span /> Mechanical · Electrical · Plumbing
              </div>
              <h1>
                Building systems,<br />
                <em>engineered properly.</em>
              </h1>
              <p>
                Design, installation, maintenance and repair for the systems that
                keep buildings warm, ventilated, powered and supplied with water.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#contact">
                  Request a quote <Arrow />
                </a>
                <a className="button button-text" href="#services">
                  Explore our services <Arrow />
                </a>
              </div>
            </div>

            <div
              className="hero-visual"
              aria-label="HVAC system on a commercial rooftop"
            >
              <div className="visual-photo">
                <Image
                  src={hvacImage}
                  alt="Commercial HVAC system"
                  fill
                  priority
                  sizes="(max-width: 980px) 320px, 390px"
                />
                <div className="visual-photo-label">
                  <span>01</span>
                  <small>HVAC systems</small>
                </div>
                <div className="visual-status">
                  <i /> Systems operational
                </div>
              </div>
            </div>
          </div>
          <div className="container trust-strip">
            <div>
              <strong>MEP</strong>
              <span>Complete building services</span>
            </div>
            <div>
              <strong>Design</strong>
              <span>To commissioning</span>
            </div>
            <div>
              <strong>Support</strong>
              <span>Maintenance &amp; repair</span>
            </div>
            <div>
              <strong>Ireland</strong>
              <span>Built to Irish standards</span>
            </div>
          </div>
        </section>

        <section className="about section" id="about">
          <div className="container about-grid">
            <div className="section-heading">
              <div className="eyebrow dark">
                <span /> About Thermex
              </div>
              <h2>
                One engineer.<br />Complete oversight.
              </h2>
            </div>
            <div className="about-copy">
              <p className="lead">
                Thermex Engineering is an Irish engineering company providing
                mechanical, electrical and plumbing services.
              </p>
              <p>
                We design, install, maintain and repair the systems that keep
                buildings warm, ventilated, powered and supplied with water.
              </p>
              <p>
                Led by a mechanical engineer with more than five years’ experience
                in HVAC and building services design, estimation, manufacturing and
                plant maintenance, you deal directly with someone who understands
                both the design and the equipment in the plant room.
              </p>
            </div>
          </div>
        </section>

        <section className="system-showcase">
          <div className="container showcase-grid">
            <figure className="showcase-card showcase-main">
              <Image
                src={mepImage}
                alt="MEP plant room with pumps and pipework"
                fill
                sizes="(max-width: 720px) 100vw, 62vw"
              />
              <figcaption>
                <span>Plant rooms &amp; pipework</span>
                <strong>Integrated MEP installation</strong>
              </figcaption>
            </figure>
            <figure className="showcase-card showcase-secondary">
              <Image
                src={hvacImage}
                alt="Commercial HVAC equipment"
                fill
                sizes="(max-width: 720px) 100vw, 38vw"
              />
              <figcaption>
                <span>Heating &amp; ventilation</span>
                <strong>Efficient system performance</strong>
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="services section" id="services">
          <div className="container">
            <div className="section-heading split">
              <div>
                <div className="eyebrow dark">
                  <span /> Our services
                </div>
                <h2>
                  Building services,<br />without the gaps.
                </h2>
              </div>
              <p>
                From the first survey and load calculation through to a
                commissioned, reliable system.
              </p>
            </div>

            <div className="service-grid">
              <article className="service-card featured">
                <div className="card-number">01</div>
                <div className="service-icon">
                  <ServiceIcon type="heat" />
                </div>
                <h3>Heating &amp; cooling</h3>
                <p>
                  Heat pumps, boilers, radiators, underfloor heating and air
                  conditioning designed for efficient performance.
                </p>
                <a
                  href="#contact"
                  aria-label="Enquire about heating and cooling"
                >
                  <Arrow />
                </a>
              </article>
              <article className="service-card">
                <div className="card-number">02</div>
                <div className="service-icon">
                  <ServiceIcon type="air" />
                </div>
                <h3>Ventilation</h3>
                <p>
                  Air handling units, heat recovery ventilation, ductwork and
                  extract systems.
                </p>
                <a href="#contact" aria-label="Enquire about ventilation">
                  <Arrow />
                </a>
              </article>
              <article className="service-card">
                <div className="card-number">03</div>
                <div className="service-icon">
                  <ServiceIcon type="water" />
                </div>
                <h3>Plumbing &amp; water</h3>
                <p>
                  Hot and cold water, drainage, pumps and pipework for dependable
                  supply.
                </p>
                <a
                  href="#contact"
                  aria-label="Enquire about plumbing and water"
                >
                  <Arrow />
                </a>
              </article>
              <article className="service-card">
                <div className="card-number">04</div>
                <div className="service-icon">
                  <ServiceIcon type="electric" />
                </div>
                <h3>Electrical</h3>
                <p>
                  Power, lighting and controls for integrated building systems.
                </p>
                <a
                  href="#contact"
                  aria-label="Enquire about electrical services"
                >
                  <Arrow />
                </a>
              </article>
            </div>

            <div className="design-band">
              <div>
                <span className="band-kicker">Design &amp; estimation</span>
                <h3>
                  Calculations. Equipment selection. Clear proposals.
                </h3>
              </div>
              <ul>
                <li>Technical calculations</li>
                <li>Equipment selection</li>
                <li>Drawings &amp; BIM coordination</li>
                <li>Costed proposals</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="support section">
          <div className="container support-grid">
            <article>
              <div className="support-head">
                <span>01</span>
                <div className="eyebrow light">
                  <span /> Maintenance
                </div>
              </div>
              <h2>Prevent the breakdown before it happens.</h2>
              <p>Planned maintenance finds wear before it becomes a problem.</p>
              <ul>
                <li>
                  Scheduled servicing of heating, cooling, ventilation and pumping
                  equipment
                </li>
                <li>Filter changes, cleaning, lubrication and performance checks</li>
                <li>Condition surveys with prioritised recommendations</li>
                <li>Written service records after every visit</li>
              </ul>
            </article>
            <article>
              <div className="support-head">
                <span>02</span>
                <div className="eyebrow light">
                  <span /> Repairs
                </div>
              </div>
              <h2>Fix the cause, not just the symptom.</h2>
              <p>We diagnose the fault and complete a lasting, practical repair.</p>
              <ul>
                <li>Fault finding across mechanical, electrical and plumbing systems</li>
                <li>Repair or replacement of pumps, valves, fans, motors and controls</li>
                <li>Leak repairs and pipework replacement</li>
                <li>Upgrades where a repair is no longer good value</li>
              </ul>
            </article>
          </div>
        </section>

        <section className="sectors section" id="sectors">
          <div className="container">
            <div className="section-heading split">
              <div>
                <div className="eyebrow dark">
                  <span /> Who we work with
                </div>
                <h2>
                  Different buildings.<br />The same standard.
                </h2>
              </div>
            </div>
            <div className="sector-grid">
              {[
                ["01", "Commercial", "Offices, retail, hotels and restaurants"],
                ["02", "Industrial", "Factories, workshops and warehouses"],
                ["03", "Residential", "Homes, apartment blocks and managed properties"],
                ["04", "Construction", "Main contractors, developers and design teams"],
              ].map(([no, title, text]) => (
                <article key={title}>
                  <span>{no}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="process section" id="process">
          <div className="container process-grid">
            <div className="process-intro">
              <div className="eyebrow light">
                <span /> How we work
              </div>
              <h2>
                Clear from the<br />first conversation.
              </h2>
              <p>
                A straightforward process, with no surprises and no unnecessary
                disruption.
              </p>
            </div>
            <div className="process-list">
              {[
                [
                  "01",
                  "Survey",
                  "We visit the site and agree what is needed.",
                ],
                [
                  "02",
                  "Quote",
                  "You receive a written scope and price before work starts.",
                ],
                [
                  "03",
                  "Deliver",
                  "We agree a programme and keep disruption to occupants low.",
                ],
                [
                  "04",
                  "Test & hand over",
                  "We check the system and provide the relevant records.",
                ],
                [
                  "05",
                  "Support",
                  "We remain available for maintenance and repairs.",
                ],
              ].map(([no, title, text]) => (
                <div className="process-step" key={title}>
                  <span>{no}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="quality section">
          <div className="container quality-grid">
            <div className="section-heading">
              <div className="eyebrow dark">
                <span /> Quality &amp; safety
              </div>
              <h2>
                Work done right.<br />Work done safely.
              </h2>
            </div>
            <div className="quality-copy">
              <p>
                We work to the Irish Building Regulations and the IS, EN and CIBSE
                standards that apply to each project.
              </p>
              <p>
                Risks are assessed before work begins. Gas, electrical and
                refrigerant work is carried out only by people holding the
                registration or certification required in Ireland.
              </p>
              <div className="standards">
                <span>Irish Building Regulations</span>
                <span>IS / EN / CIBSE</span>
                <span>Risk assessed</span>
              </div>
            </div>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="container contact-grid">
            <div>
              <div className="eyebrow light">
                <span /> Start a project
              </div>
              <h2>
                Let’s talk about<br />your building systems.
              </h2>
            </div>
            <div className="contact-panel">
              <p>
                Speak directly with an engineer about design, installation,
                maintenance or repair.
              </p>
              <a className="contact-link" href="mailto:info@thermexengineering.ie">
                <span>Email</span>
                <strong>info@thermexengineering.ie</strong>
                <Arrow />
              </a>
              <div className="contact-address">
                <span>Address</span>
                <strong>
                  THERMEX ENGINEERING LIMITED<br />
                  Registered Office: UNIT 6 Bridgeway Business Park, Athlone Road, Longford, N39P8K8<br />
                  CRO Number: 830215 · Company Tax Number: 4864456FH
                </strong>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-grid">
          <a className="brand footer-brand" href="#top">
            <Image
              src={thermexFooterLogo}
              alt="Thermex Engineering"
              className="brand-logo"
              priority
            />
          </a>
          <p>Mechanical, electrical and plumbing services across Ireland.</p>
          <div className="footer-meta">
            <span>© 2026 Thermex Engineering</span>
            <a href="#top">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </>
  );
}
