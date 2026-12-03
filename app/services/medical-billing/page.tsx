import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";
import RevenueRecoveryEstimator from "@/components/RevenueRecoveryEstimator";
import { servicesDetailMap } from "@/lib/servicesData";

const data = servicesDetailMap["medical-billing"];

export const metadata: Metadata = {
  title: data.metaTitle,
  description: data.metaDescription,
  openGraph: {
    title: data.metaTitle,
    description: data.metaDescription,
  },
};

export default function MedicalBillingPage() {
  return (
    <ServicePageTemplate
      data={data}
      extraSection={<RevenueRecoveryEstimator />}
    />
  );
}
