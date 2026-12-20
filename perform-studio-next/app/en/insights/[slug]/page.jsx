import { InsightPage, insightParams } from '../../../../components/pages';

export const generateStaticParams = insightParams;

export default function Page({ params }) {
  return <InsightPage lang="en" params={params} />;
}
