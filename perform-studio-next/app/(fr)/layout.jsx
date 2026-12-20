import '@fontsource/anton-sc/latin.css';
import '@fontsource-variable/inter';
import '../globals.css';
import { SiteDocument, siteMetadata } from '../../components/pages';

export const metadata = siteMetadata('fr');

export default function Layout({ children }) {
  return <SiteDocument lang="fr">{children}</SiteDocument>;
}
