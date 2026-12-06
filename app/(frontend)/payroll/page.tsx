import FeaturePage, { featureMetadata } from "@/components/features/FeaturePage";

// Copy: content/featurePages.ts. Prerendered, and regenerated every 10 minutes (and when an
// article is saved) so the related guides stay current without a deploy.
export const revalidate = 600;
export const metadata = featureMetadata("payroll");

export default function PayrollPage() {
  return <FeaturePage slug="payroll" />;
}
