import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TrustSection from "@/components/TrustSection";
import ServicesGrid from "@/components/ServicesGrid";
import Portfolio from "@/components/Portfolio";
import Reviews from "@/components/Reviews";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

interface PageProps {
  params: Promise<{ slug: string }>;
}

const VALID_SLUGS = ["manchester", "cheshire", "derbyshire", "yorkshire"];

export function generateStaticParams() {
  return VALID_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  if (!VALID_SLUGS.includes(slug)) {
    return {};
  }
  const locationName = slug.charAt(0).toUpperCase() + slug.slice(1);
  return {
    title: `Garage Conversions & Home Extensions in ${locationName} | PLH Building Services`,
    description: `Elite garage conversions, structural home extensions, and kitchen/bathroom renovations in ${locationName}. Managed from design to completion by PLH Building Services.`,
  };
}

export default async function LocationPage({ params }: PageProps) {
  const { slug } = await params;

  if (!VALID_SLUGS.includes(slug)) {
    notFound();
  }

  const locationName = slug.charAt(0).toUpperCase() + slug.slice(1);

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <HeroSection location={locationName} />
      <TrustSection />
      <ServicesGrid />
      <Portfolio />
      <Reviews />
      <ContactForm />
      <Footer />
    </main>
  );
}
