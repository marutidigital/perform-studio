import { ServicePage, serviceParams, serviceMetadata } from '../../../../components/pages';

export const generateStaticParams = serviceParams;
export const generateMetadata = ({ params }) => serviceMetadata('en', params);

export default function Page({ params }) {
  return <ServicePage lang="en" params={params} />;
}
