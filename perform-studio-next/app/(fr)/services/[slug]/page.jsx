import { ServicePage, serviceParams, serviceMetadata } from '../../../../components/pages';

export const generateStaticParams = serviceParams;
export const generateMetadata = ({ params }) => serviceMetadata('fr', params);

export default function Page({ params }) {
  return <ServicePage lang="fr" params={params} />;
}
