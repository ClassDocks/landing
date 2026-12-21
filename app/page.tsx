import Slideshow from "@/components/Slideshow";
import Carousel from "@/components/Carousel";
import FeatureRows from "@/components/FeatureRows";
import CampusSafety from "@/components/CampusSafety";
import Pricing from "@/components/Pricing";
import Faq from "@/components/Faq";
import Photos from "@/components/Photos";
import FactsStrip from "@/components/FactsStrip";
import Showcase from "@/components/Showcase";
import Monday from "@/components/Monday";
import Roles from "@/components/Roles";
import HowItWorks from "@/components/HowItWorks";
import CtaSection from "@/components/CtaSection";

export default function Page() {
  return (
    <>
      <Slideshow />
      <FactsStrip />
      <Showcase />
      <Monday />
      <Carousel />
      <FeatureRows />
      <Roles />
      <HowItWorks />
      <Photos />
      <CampusSafety />
      <Pricing />
      <Faq />
      <CtaSection />
    </>
  );
}
