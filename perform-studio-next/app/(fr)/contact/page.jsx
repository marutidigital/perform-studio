import { ContactPage, contactMetadata } from '../../../components/contact';

export const metadata = contactMetadata('fr');

export default function Page() {
  return <ContactPage lang="fr" />;
}
