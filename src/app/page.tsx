import Image from "next/image";
import { Building2, Droplets, Home, Hotel } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";
import { WaterCaustics } from "@/components/WaterCaustics";
import { BookingSection } from "@/components/BookingSection";
import { HeroCallLink, SelectTankerButton } from "@/components/FleetActions";

const SUPPLY_ICONS = {
  home: Home,
  apartments: Building2,
  hotels: Hotel,
  commercial: Droplets,
} as const;

export default function HomePage() {
  return (
    <>
      <header className="site-nav">
        <div className="container site-nav__inner">
          <a href="#top" className="brand" aria-label="Kesireddy’s Water Supply home">
            {SITE_CONFIG.shortName}
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            <a href="#fleet">Fleet</a>
            <a href="#coverage">Service</a>
            <a href="#proprietor">Proprietor</a>
          </nav>

          <a href="#book" className="nav-action">
            Book a tanker
          </a>
        </div>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-heading">
          <WaterCaustics />
          <div className="container hero__grid">
            <div className="hero__copy">
              <h1 id="hero-heading">Clean water tankers across Hyderabad.</h1>
              <p className="hero__lead">
                24-hour drinking and bore water in 5 KL and 10 KL tankers for homes,
                apartments, hotels, and HMWSSB supply.
              </p>
              <ul className="hero-sectors" aria-label="Sectors served">
                <li className="hero-sectors__item">
                  <Home size={16} strokeWidth={1.75} aria-hidden="true" />
                  <span>Homes</span>
                </li>
                <li className="hero-sectors__item">
                  <Building2 size={16} strokeWidth={1.75} aria-hidden="true" />
                  <span>Apartments</span>
                </li>
                <li className="hero-sectors__item">
                  <Hotel size={16} strokeWidth={1.75} aria-hidden="true" />
                  <span>Hotels</span>
                </li>
                <li className="hero-sectors__item">
                  <Droplets size={16} strokeWidth={1.75} aria-hidden="true" />
                  <span>HMWSSB</span>
                </li>
              </ul>
              <div className="hero__actions">
                <a href="#book" className="btn btn--primary">
                  Book a tanker
                </a>
                <HeroCallLink />
              </div>
            </div>

            <figure className="hero__media">
              <div className="hero__frame">
                <Image
                  src="/images/tanker-10000.jpg"
                  alt="Kesireddy’s 10,000 liter blue water tanker parked in a sunlit Hyderabad commercial courtyard"
                  width={1200}
                  height={900}
                  priority
                  className="hero__image"
                />
              </div>
              <figcaption className="hero__caption">
                <span>10 KL bulk tanker</span>
                <span>Shivarampally, Rajendranagar</span>
              </figcaption>
            </figure>
          </div>
        </section>

        <section id="fleet" className="section" aria-labelledby="fleet-heading">
          <div className="container">
            <div className="section-head">
              <h2 id="fleet-heading">Two capacities, built for city roads</h2>
              <p className="section-head__lead">
                Pick the tanker size that fits your gate access and storage sump.
              </p>
            </div>

            <div className="fleet-grid">
              <div className="lane-list">
                {SITE_CONFIG.tankers.map((tanker) => (
                  <article key={tanker.id} className="lane-row">
                    <div className="lane-row__capacity">{tanker.capacity}</div>
                    <div className="lane-row__body">
                      <h3 className="lane-row__title">{tanker.title}</h3>
                      <p className="lane-row__desc">{tanker.description}</p>
                      <span className="lane-row__meta">{tanker.bestFor}</span>
                    </div>
                    <SelectTankerButton
                      liters={tanker.id}
                      label={`Select ${tanker.capacity}`}
                    />
                  </article>
                ))}
              </div>

              <figure className="fleet-media">
                <div className="fleet-media__frame">
                  <Image
                    src="/images/tanker-5000.jpg"
                    alt="Compact 5,000 liter blue water tanker ready for commercial and city-lane deliveries"
                    width={1000}
                    height={750}
                    className="fleet-media__img"
                  />
                </div>
                <figcaption className="fleet-media__caption">
                  5,000 liter city tanker for tighter commercial driveways
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <BookingSection />

        <section id="coverage" className="section" aria-labelledby="coverage-heading">
          <div className="container">
            <h2 id="coverage-heading" className="statement">
              Water supply for homes, residential complexes, hotels, and HMWSSB.
            </h2>

            <ul className="supply-list" aria-label="Properties and sectors served">
              {SITE_CONFIG.suppliedFor.map((item) => {
                const Icon = SUPPLY_ICONS[item.icon];
                return (
                  <li key={item.title} className="supply-item">
                    <span className="supply-item__icon" aria-hidden="true">
                      <Icon size={20} strokeWidth={1.75} />
                    </span>
                    <div className="supply-item__copy">
                      <h3 className="supply-item__title">{item.title}</h3>
                      <p className="supply-item__detail">{item.detail}</p>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="pillars">
              {SITE_CONFIG.coveragePillars.map((pillar) => (
                <div key={pillar.title} className="pillar">
                  <h3 className="pillar__title">{pillar.title}</h3>
                  <p className="pillar__body">{pillar.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="proprietor"
          className="section section--compact section--band"
          aria-labelledby="proprietor-heading"
        >
          <div className="container proprietor-grid">
            <figure className="proprietor-figure">
              <div className="proprietor-frame">
                <Image
                  src="/images/arvind-kesireddy.jpg"
                  alt="Portrait of Arvind Kesireddy, proprietor of Kesireddy’s Water Supply"
                  width={800}
                  height={1000}
                  className="proprietor-img"
                />
              </div>
            </figure>

            <div className="proprietor-copy">
              <h2 id="proprietor-heading">{SITE_CONFIG.proprietor}</h2>
              <p className="proprietor-role">
                {SITE_CONFIG.proprietorRole}, {SITE_CONFIG.brandName}
              </p>
              <p className="proprietor-bio">
                Based at {SITE_CONFIG.address}, our team provides fast, safe 24-hour
                drinking and bore water in 5 KL and 10 KL tankers for homes,
                residential complexes, hotels, commercial sites, and HMWSSB supply.
              </p>

              <div className="proprietor-contacts">
                {SITE_CONFIG.phones.map((item) => (
                  <a key={item.href} href={item.href} className="btn btn--clear">
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-mast">
          <div className="footer-wordmark">{SITE_CONFIG.brandName}</div>
          <div className="footer-meta">
            <span>
              {SITE_CONFIG.proprietor}, {SITE_CONFIG.address}
            </span>
            <div className="footer-links">
              <a href="#fleet">Fleet</a>
              <a href="#book">Book a tanker</a>
              <a href={SITE_CONFIG.phones[0].href}>{SITE_CONFIG.phones[0].label}</a>
              <a href={SITE_CONFIG.phones[1].href}>{SITE_CONFIG.phones[1].label}</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
