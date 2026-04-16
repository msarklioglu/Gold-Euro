import { HeroSection } from "@/components/home/HeroSection";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { BullionCollection } from "@/components/home/BullionCollection";
import { WhyUs } from "@/components/home/WhyUs";
import { CTASection } from "@/components/home/CTASection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturedProducts />
      <BullionCollection />
      <WhyUs />
      <CTASection />
    </>
  );
}
