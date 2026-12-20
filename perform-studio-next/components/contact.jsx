import { Booking, Footer, Header } from './site';
import { copy, studio } from '../lib/content';

// Coordinates from swisstopo. Walking estimates use OpenStreetMap pedestrian routes.
const mapUrl = 'https://www.openstreetmap.org/export/embed.html?bbox=6.151%2C46.1942%2C6.177%2C46.2075&layer=mapnik&marker=46.200832%2C6.164048';

const landmarks = [
  { fr: 'Gare de Genève-Eaux-Vives', en: 'Genève-Eaux-Vives station', origin: '46.200764,6.165839', metres: 270, minutes: 4 },
  { fr: 'Comédie de Genève', en: 'Comédie de Genève', origin: '46.201164,6.165704', metres: 270, minutes: 4 },
  { fr: 'Parc La Grange · entrée Frontenex', en: 'Parc La Grange · Frontenex entrance', origin: '46.203940,6.168650', metres: 680, minutes: 9 },
  { fr: 'Jet d’Eau', en: 'Jet d’Eau', origin: '46.207375,6.155867', metres: 1100, minutes: 15 },
  { fr: 'Horloge fleurie · Jardin anglais', en: 'Flower Clock · Jardin anglais', origin: '46.204192,6.150989', metres: 1200, minutes: 16 },
  { fr: 'Gare Cornavin', en: 'Cornavin station', origin: '46.209736,6.142438', metres: 2200, minutes: 30 },
];

function directionsUrl(origin) {
  const params = new URLSearchParams({ api: '1', destination: `${studio.address}, Suisse` });
  if (origin) {
    params.set('origin', origin);
    params.set('travelmode', 'walking');
  }
  return `https://www.google.com/maps/dir/?${params}`;
}

export function contactMetadata(lang) {
  return { title: copy[lang].nav[4], description: copy[lang].visit.description };
}

export function ContactPage({ lang }) {
  const t = copy[lang];
  const visit = t.visit;
  const path = '/contact/';
  const decimal = new Intl.NumberFormat(lang === 'fr' ? 'fr-CH' : 'en', { maximumFractionDigits: 1 });

  return (
    <>
      <Header lang={lang} path={path} />
      <main id="main">
        <section className="blue-block subhero contact-hero">
          <div className="wrap"><h1>{t.nav[4]}</h1></div>
        </section>

        <div className="wrap contact-page">
          <section className="contact-location" aria-labelledby="studio-location">
            <div className="contact-address">
              <h2 id="studio-location">{studio.name}</h2>
              <address>
                <p>{studio.address}</p>
                <a href={`mailto:${studio.email}`}>{studio.email}</a>
                <a href={`tel:${studio.phone.replaceAll(' ', '')}`}>{studio.phone}</a>
              </address>
              <p>{visit.appointment}</p>
              <div className="contact-actions">
                <a className="button blue" href={directionsUrl()} target="_blank" rel="noopener">
                  {visit.directions}<span aria-hidden="true">↗</span>
                </a>
                <a className="contact-book" href="#contact">{visit.booking}</a>
              </div>
            </div>
            <iframe className="contact-map" src={mapUrl} title={visit.mapTitle} loading="lazy" />
          </section>

          <div className="contact-travel">
            <section aria-labelledby="walking-distances">
              <h2 id="walking-distances">{visit.distanceHeading}</h2>
              <ul className="contact-landmarks">
                {landmarks.map(({ origin, metres, minutes, [lang]: name }) => (
                  <li key={origin}>
                    <a href={directionsUrl(origin)} target="_blank" rel="noopener">
                      <span>{name}</span>
                      <span className="contact-distance">
                        {metres < 1000 ? `${metres} m` : `${decimal.format(metres / 1000)} km`} · {minutes} min
                        <span aria-hidden="true">↗</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="contact-estimates">{visit.estimates}</p>
            </section>
            <section aria-labelledby="getting-here">
              <h2 id="getting-here">{visit.access}</h2>
              <dl className="contact-transit">
                <dt>{visit.transit}</dt>
                <dd>{visit.transitText}</dd>
                <dt>{visit.car}</dt>
                <dd><a href="https://ch.parkindigo.com/parkings/parking-gare-des-eaux-vives/" target="_blank" rel="noopener">Parking Gare des Eaux-Vives <span aria-hidden="true">↗</span></a></dd>
              </dl>
            </section>
          </div>
        </div>

        <Booking lang={lang} />
      </main>
      <Footer lang={lang} path={path} />
    </>
  );
}
