import Pricing from "@/components/Pricing";
import Faq from "@/components/Faq";
import CtaSection from "@/components/CtaSection";

export const metadata = { title: "Pricing · ClassDock" };

export default function Page() {
  return (
    <>
      <Pricing />
      <Faq />
      <CtaSection />
    </>
  );
}
