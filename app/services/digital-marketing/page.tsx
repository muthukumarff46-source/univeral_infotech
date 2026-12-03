import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";
import { servicesDetailMap } from "@/lib/servicesData";

const data = servicesDetailMap["digital-marketing"];

export const metadata: Metadata = {
  title: data.metaTitle,
  description: data.metaDescription,
  openGraph: {
    title: data.metaTitle,
    description: data.metaDescription,
  },
};

export default function DigitalMarketingPage() {
  return <ServicePageTemplate data={data} />;
}
