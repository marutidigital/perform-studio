import '@fontsource/anton-sc/latin.css';
import '@fontsource-variable/inter';
import '../globals.css';
import { SiteDocument, siteMetadata } from '../../components/pages';

export const metadata = siteMetadata('en');

export default function Layout({ children }) {
  return <SiteDocument lang="en">{children}</SiteDocument>;
}
