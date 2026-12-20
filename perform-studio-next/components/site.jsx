import { categories, copy, route, serviceRoute, services, studio } from '../lib/content';
import { ApproachReveal, BookingForm, Gallery, Menu, ServiceRail } from './interactions';

const processImages = ['process-assessment', 'process-planning', 'process-coaching', 'process-follow-up'];
// Space reused portraits across the ring so they do not appear side by side.
const galleryPairs = [
  [26, 4], [15, 7], [14, 12], [16, 10], [18, 1],
  [17, 9], [22, 11], [21, 8], [26, 3], [24, 7],
  [25, 5], [20, 10], [23, 6], [19, 2], [27, 13],
].map(([before, after]) => ({
  before: `/images/transformations/portrait-${before}.webp`,
  after: `/images/transformations/portrait-${after}.webp`,
}));
const footerGallery = [
  97, 195, 62, 132, 160, 118, 139, 59, 94, 75, 125, 52,
  101, 66, 178, 11, 141, 69, 16, 136, 181, 87, 148, 174,
  73, 157, 56, 185, 115, 153, 164, 7, 129, 108, 167, 171,
];

function LanguageSwitcher({ lang, path }) {
  return (
    <nav className="language-links" aria-label={copy[lang].languages}>
      <a lang="fr" hrefLang="fr" aria-label="Français" aria-current={lang === 'fr' ? 'page' : undefined}
        href={route('fr', path)}>FR</a>
      <a lang="en" hrefLang="en" aria-label="English" aria-current={lang === 'en' ? 'page' : undefined}
        href={route('en', path)}>EN</a>
    </nav>
  );
}

export function Header({ lang, path = '/', hero = false }) {
  const t = copy[lang];
  const links = ['/', '/services/', '/#process', '/#transform', '/contact/'].map((path, index) => ({
    text: t.nav[index],
    href: route(lang, path),
  }));
  return (
    <header className={hero ? 'site-header in-hero' : 'site-header'}>
      <a className="brand-tab" href={route(lang)} aria-label={studio.name}>
        <span>Perform <span>Studio</span></span>
      </a>
      <div className="header-actions">
        <LanguageSwitcher lang={lang} path={path} />
        <Menu label={t.menu} closeLabel={t.close} links={links} />
      </div>
    </header>
  );
}

export function Footer({ lang, path = '/', withGallery = false }) {
  const t = copy[lang];
  const items = ['/', '/services/', '/#process', '/#transform', '/contact/'];
  return (
    <footer className="site-footer" id={withGallery ? 'photo-carousel' : undefined}>
      {withGallery && (
        <div className="footer-gallery" role="region" aria-label={t.footerGallery} tabIndex={0}>
          <div className="footer-gallery-track" style={{ '--footer-gallery-duration': `${footerGallery.length * 4}s` }}>
            {['original', 'copy'].map((strip) => (
              <div className="footer-gallery-strip" key={strip} aria-hidden={strip === 'copy' || undefined}>
                {footerGallery.map((id) => (
                  <img key={id} src={`/images/footer/studio-${id}.webp`} alt=""
                    loading="lazy" decoding="async" draggable={false} />
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
      <div className="wrap footer-inner">
        <div>
          <a className="wordmark" href={route(lang)}>Perform Studio</a>
          <p>{t.footerText}</p>
          <a className="footer-email" href={`mailto:${studio.email}`}>{studio.email}</a>
        </div>
        <nav className="footer-links" aria-label={t.nav[1]}>
          {items.map((item, index) => <a key={item} href={route(lang, item)}>{t.nav[index]}</a>)}
        </nav>
        <nav className="footer-links" aria-label={t.resources}>
          <a href={route(lang, '/insights/')}>{t.insights}</a>
          <a href={route(lang, '/#faq')}>FAQ</a>
          <a href={route(lang, '/#advantages')}>{t.benefits[0]}</a>
        </nav>
        <LanguageSwitcher lang={lang} path={path} />
      </div>
      <div className="wrap footer-fineprint">© {studio.name}. {t.rights}</div>
    </footer>
  );
}

export function SectionHeading({ label, title, align = 'left' }) {
  return (
    <div className={`section-heading ${align === 'center' ? 'centered' : ''}`}>
      {label && <p className="eyebrow">({label})</p>}
      <h2>{title}</h2>
    </div>
  );
}

function Hero({ lang }) {
  const t = copy[lang];
  return (
    <section className="hero" id="hero">
      <picture className="hero-media">
        <source media="(max-width: 600px)" srcSet="/images/hero-phone.webp" />
        <source media="(max-width: 1050px)" srcSet="/images/hero-tablet.webp" />
        <img src="/images/hero.webp" alt={t.illustration} fetchPriority="high" width="1920" height="1080" />
      </picture>
      <Header lang={lang} hero />
      <div className="hero-content">
        <div className="hero-facts">{t.heroFacts.map((fact) => <span key={fact}>{fact}</span>)}</div>
        <h1>{t.hero.map((line) => <span key={line}>{line}</span>)}</h1>
        <p>{t.heroText}</p>
        <a className="button blue hero-services" href={route(lang, '/services/')}>{t.seeServices}</a>
      </div>
      <a href="#transform" className="hero-gallery">
        <img src="/images/hero-cover.webp" alt="" width="480" height="269" />
        <span className="media-arrow" aria-hidden="true">▶</span>
        <span className="hero-gallery-label">{t.illustration}</span>
      </a>
      <div className="hero-book"><a href="#contact" className="button blue">{t.contact} <span aria-hidden="true">↗</span></a></div>
    </section>
  );
}

function Founder({ lang }) {
  const t = copy[lang];
  return (
    <section className="founder dark-block section-pad" id="coach">
      <div className="wrap">
        <div className="founder-grid">
          <div className="founder-copy">
            <SectionHeading label={t.founderLabel} title="Sylvain Delobel" />
            <p>{t.founderText}</p>
          </div>
          <img className="founder-photo" src="/images/sylvain-founder.webp" alt={t.sylvainPortrait} loading="lazy" width="1086" height="1449" />
        </div>
        <dl className="founder-stats">
          {t.stats.map(([number, detail]) => <div key={number}><dt>{number}</dt><dd>{detail}</dd></div>)}
        </dl>
      </div>
    </section>
  );
}

function FeaturedServices({ lang }) {
  const t = copy[lang];
  return (
    <section className="section-pad" id="service">
      <div className="wrap">
        <SectionHeading label={t.serviceHeading[0]} title={t.serviceHeading[1]} align="center" />
      </div>
      <ServiceRail label={t.serviceHeading[0]} previous={t.previousService} next={t.nextService}>
        {categories.map((category) => {
          const service = services.find((service) => service.id === category.first);
          const { price, duration, desc } = service[lang];
          const photo = category.key === 'private'
            ? { filename: 'sylvain-coaching', alt: t.sylvainCoaching }
            : { filename: category.key, alt: '' };
          return (
            <a className="feature-card" href={serviceRoute(lang, service)} key={category.key}>
              <div className="feature-copy">
                <h3>{category[lang]}</h3>
                <p>{desc}</p>
                <dl>
                  <div><dt>{t.from}</dt><dd>{price}</dd></div>
                  <div><dt>{t.duration}</dt><dd>{duration}</dd></div>
                </dl>
                <div className="feature-tags"><span>{category[lang]}</span><span>Genève</span><span>{t.appointment}</span></div>
              </div>
              <div className="feature-photo">
                <img src={`/images/${photo.filename}.webp`} alt={photo.alt} loading="lazy" />
                <span className="card-arrow" aria-hidden="true">↗</span>
              </div>
            </a>
          );
        })}
      </ServiceRail>
      <div className="wrap catalogue-link">
        <div>
          <h3>{t.catalogueCallout[0]}</h3>
          <p>{t.catalogueCallout[1]}</p>
        </div>
        <a className="button blue catalogue-button" href={route(lang, '/services/')}>
          {t.exploreCatalogue}<span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}

function Approach({ lang }) {
  const t = copy[lang];
  const tiles = t.benefitsList.slice(0, 4);
  return (
    <section className="section-pad approach" id="chooseme">
      <div className="wrap">
        <SectionHeading label={t.approach[0]} title={t.approach[1]} align="center" />
        <ApproachReveal>
          <div className="approach-column">
            {tiles.slice(0, 2).map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}
          </div>
          <img className="approach-photo" src="/images/sylvain-hero.webp" alt={t.sylvainPortrait} loading="lazy" />
          <div className="approach-column">
            {tiles.slice(2).map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </ApproachReveal>
      </div>
    </section>
  );
}

function Process({ lang }) {
  const t = copy[lang];
  return (
    <section className="blue-block section-pad" id="process">
      <div className="wrap process-grid">
        <div className="process-intro">
          <SectionHeading label={t.processHeading[0]} title={t.processHeading[1]} />
          <p>{t.processText}</p>
        </div>
        <div className="process-list">
          {t.steps.map(([title, text], index) => (
            <article className="step-card" key={title}>
              <img src={`/images/${processImages[index]}.webp`} alt="" loading="lazy" />
              <span>{t.step} {index + 1}.</span>
              <div><h3>{title}</h3><p>{text}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ({ lang }) {
  const t = copy[lang];
  return (
    <section className="blue-block section-pad" id="faq">
      <div className="wrap">
        <SectionHeading label={t.faqHeading[0]} title={t.faqHeading[1]} align="center" />
        <div className="faq-grid">
          <div>
            <div className="faq-photo">
              <img src="/images/faq.webp" alt={t.faqPhoto} loading="lazy" decoding="async" />
            </div>
            <p>{t.faqIntro}</p>
          </div>
          <div className="faq-list">
            {t.faq.map(([question, answer], index) => <details name="questions" key={question} open={index === 0}>
              <summary>{question}<span aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>)}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Booking({ lang }) {
  const t = copy[lang];
  const options = services.map((service) => ({
    id: service.slug,
    label: `${service[lang].title} · ${service[lang].price}`,
  }));

  return (
    <section className="dark-block section-pad contact" id="contact">
      <div className="wrap">
        <SectionHeading label={t.bookingHeading[0]} title={t.bookingHeading[1]} align="center" />
        <p className="form-intro">{t.bookingText}</p>
        <BookingForm form={t.form} options={options} recipient={studio.email} />
      </div>
    </section>
  );
}

export function Home({ lang }) {
  const t = copy[lang];
  return (
    <>
      <main id="main">
        <Hero lang={lang} />
        <Founder lang={lang} />
        <FeaturedServices lang={lang} />
        <Approach lang={lang} />
        <Process lang={lang} />
        <section className="section-pad gallery-section" id="transform">
          <div className="wrap">
            <SectionHeading label={t.illustration} title={t.gallery} align="center" />
          </div>
          <Gallery images={galleryPairs}
            label={t.gallery} beforeLabel={t.galleryBefore} afterLabel={t.galleryAfter} caption={t.galleryIllustration}
            previous={t.previous} next={t.next} pause={t.pauseGallery} play={t.playGallery} />
        </section>
        <section className="section-pad benefits" id="advantages">
          <div className="wrap">
            <SectionHeading label={t.benefits[0]} title={t.benefits[1]} align="center" />
            <div className="benefit-grid">
              {t.benefitsList.map(([title, text]) => (
                <article key={title}><p>{text}</p><h3>{title}</h3><span>{studio.name}</span></article>
              ))}
            </div>
          </div>
        </section>
        <FAQ lang={lang} />
        <Booking lang={lang} />
      </main>
      <Footer lang={lang} withGallery />
    </>
  );
}
