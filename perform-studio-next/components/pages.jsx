import { notFound } from 'next/navigation';
import { Header, Footer, SectionHeading } from './site';
import { categories, copy, route, serviceRoute, services, studio } from '../lib/content';

const insights = [
  { key: 'premier-bilan', image: 'process-assessment', fr: ['Préparer votre premier bilan', 'Le bilan découverte dure 60 minutes. Il aborde vos objectifs, votre mobilité et votre situation actuelle. Pensez aux activités que vous pratiquez, aux mouvements que vous souhaitez améliorer et à vos disponibilités.'],
    en: ['Preparing for your first assessment', 'The discovery assessment lasts 60 minutes and looks at your goals, mobility and starting point. Think about the activities you do, what you want to improve and when you can train.'] },
  { key: 'choisir-sa-formule', image: 'private', fr: ['Choisir votre formule', 'La séance individuelle permet de découvrir le studio. Les packs accompagnent un travail sur plusieurs séances, tandis que les formules duo et petit groupe permettent de s’entraîner ensemble. Comparez les durées et les tarifs dans le catalogue.'],
    en: ['Choosing your programme', 'Start with a single private session, use a pack for consistent coaching or train together with a duo or small-group programme. Compare durations and prices in the catalogue.'] },
  { key: 'sentrainer-a-distance', image: 'process-coaching', fr: ['S’entraîner à distance', 'Le coaching en ligne inclut une programmation, des retours vidéo et des échanges avec le coach. La formule hybride combine quatre séances en studio et un suivi à distance.'],
    en: ['Training remotely', 'Online coaching includes programming, video feedback and check-ins. The hybrid programme combines four studio sessions with remote support.'] },
];

export const serviceParams = () => services.map(({ slug }) => ({ slug }));
export const insightParams = () => insights.map(({ key }) => ({ slug: key }));

export async function serviceMetadata(lang, params) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) return {};
  return { title: service[lang].title, description: service[lang].desc };
}

export function Catalogue({ lang }) {
  const t = copy[lang];
  const path = '/services/';

  return (
    <>
      <Header lang={lang} path={path} />
      <main id="main">
        <div className="subhero blue-block">
          <div className="wrap">
            <p className="eyebrow">({t.serviceHeading[0]})</p>
            <h1>{t.catalogueTitle}</h1>
            <p>{t.catalogueText}</p>
          </div>
        </div>
        <div className="wrap catalogue">
          <nav className="category-links" aria-label={t.nav[1]}>
            {categories.map((category) => <a key={category.key} href={`#${category.key}`}>{category[lang]} <span aria-hidden="true">↓</span></a>)}
          </nav>
          {categories.map((category) => (
            <section className="catalogue-group" key={category.key} id={category.key}>
              <SectionHeading title={category[lang]} />
              <div className="catalogue-grid">
                {services.filter((service) => service.cat === category.key).map((service) => {
                  const selected = service[lang];
                  return (
                    <a key={service.id} className="catalogue-card" href={serviceRoute(lang, service)}>
                      <h3>{selected.title}</h3>
                      <p>{selected.desc}</p>
                      <span className="catalogue-card-meta"><strong>{selected.price}</strong><span>{selected.duration}</span><span aria-hidden="true">↗</span></span>
                    </a>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </main>
      <Footer lang={lang} path={path} />
    </>
  );
}

export async function ServicePage({ lang, params }) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  const t = copy[lang];
  const selected = service[lang];
  const category = categories.find((item) => item.key === service.cat);
  const related = services.filter((item) => item.cat === service.cat && item.id !== service.id).slice(0, 3);
  const bookingHref = route(lang, `/?service=${service.slug}#contact`);
  const path = `/services/${slug}/`;

  return (
    <>
      <Header lang={lang} path={path} />
      <main id="main">
        <section className="dark-block detail">
          <div className="wrap detail-grid">
            <div>
              <a className="back-link" href={route(lang, '/services/')}>← {t.allServices}</a>
              <p className="eyebrow">({category[lang]})</p>
              <h1>{selected.title}</h1>
              <p>{selected.desc}</p>
              <dl className="detail-price">
                <div><dt>{t.rate}</dt><dd>{selected.price}</dd></div>
                <div><dt>{t.duration}</dt><dd>{selected.duration}</dd></div>
              </dl>
              <a className="button blue" href={bookingHref}>{t.book} <span aria-hidden="true">↗</span></a>
            </div>
            <img src={`/images/${category.key}.webp`} alt={t.illustration} fetchPriority="high" />
          </div>
        </section>
        <section className="wrap related">
          <SectionHeading title={category[lang]} />
          <div className="catalogue-grid">
            {related.map((item) => (
              <a className="catalogue-card" href={serviceRoute(lang, item)} key={item.id}>
                <h3>{item[lang].title}</h3>
                <span className="catalogue-card-meta"><strong>{item[lang].price}</strong><span>{item[lang].duration}</span><span aria-hidden="true">↗</span></span>
              </a>
            ))}
          </div>
        </section>
      </main>
      <Footer lang={lang} path={path} />
    </>
  );
}

export function Insights({ lang }) {
  const t = copy[lang];
  const path = '/insights/';
  return (
    <>
      <Header lang={lang} path={path} />
      <main id="main">
        <div className="subhero blue-block"><div className="wrap"><h1>{t.insights}</h1></div></div>
        <div className="wrap catalogue insight-grid">
          {insights.map((item) => <a className="catalogue-card" key={item.key} href={route(lang, `/insights/${item.key}/`)}>
            <img src={`/images/${item.image}.webp`} alt="" loading="lazy" />
            <h2>{item[lang][0]}</h2>
            <span aria-hidden="true">↗</span>
          </a>)}
        </div>
      </main>
      <Footer lang={lang} path={path} />
    </>
  );
}

export async function InsightPage({ lang, params }) {
  const { slug } = await params;
  const item = insights.find(({ key }) => key === slug);
  if (!item) notFound();
  const t = copy[lang];
  const path = `/insights/${slug}/`;
  return (
    <>
      <Header lang={lang} path={path} />
      <main id="main">
        <div className="wrap article">
          <a className="back-link" href={route(lang, '/insights/')}>← {t.insights}</a>
          <h1>{item[lang][0]}</h1>
          <img src={`/images/${item.image}.webp`} alt={t.illustration} />
          <p>{item[lang][1]}</p>
          <a className="button blue" href={route(lang, '/services/')}>{t.allServices}</a>
        </div>
      </main>
      <Footer lang={lang} path={path} />
    </>
  );
}

export function SiteDocument({ lang, children }) {
  return <html lang={lang === 'fr' ? 'fr-CH' : 'en'}><body>
    <a className="skip-link" href="#main">{lang === 'fr' ? 'Aller au contenu' : 'Skip to content'}</a>
    {children}
  </body></html>;
}

export function siteMetadata(lang) {
  return {
    title: { default: `${studio.name} | ${copy[lang].meta}`, template: `%s | ${studio.name}` },
    description: copy[lang].heroText,
    icons: { icon: '/icon.svg' },
  };
}
