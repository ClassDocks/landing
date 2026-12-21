import Hero from "@/components/Hero";
import AppShowcase from "@/components/AppShowcase";
import Carousel from "@/components/Carousel";
import Extras from "@/components/Extras";
import FeatureRows from "@/components/FeatureRows";
import CtaSection from "@/components/CtaSection";
import Photos from "@/components/Photos";

export const metadata = { title: "Products · ClassDock" };

export default function Page() {
  return (
    <>
      <Carousel />
      <Hero />
      <Photos />
      <AppShowcase />
      <FeatureRows />
      <Extras />
      <CtaSection />
    </>
  );
}
