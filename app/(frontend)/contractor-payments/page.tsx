import FeaturePage, { featureMetadata } from "@/components/features/FeaturePage";

// Copy: content/featurePages.ts. Prerendered, and regenerated every 10 minutes (and when an
// article is saved) so the related guides stay current without a deploy.
export const revalidate = 600;
export const metadata = featureMetadata("contractor-payments");

export default function ContractorPaymentsPage() {
  return <FeaturePage slug="contractor-payments" />;
}
