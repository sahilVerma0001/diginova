import Header from "@/components/Header";
import Hero from "@/components/Hero";
import SocialProof from "@/components/SocialProof";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import Process from "@/components/Process";
import Portfolio from "@/components/Portfolio";
import CtaSection from "@/components/CtaSection";
import RoiCalculator from "@/components/RoiCalculator";
import Footer from "@/components/Footer";
import FloatingWidgets from "@/components/FloatingWidgets";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between w-full relative">
      <Header />
      <div className="w-full">
        <Hero />
        <SocialProof />
        <Services />
        <WhyChooseUs />
        <Process />
        <Portfolio />
        <RoiCalculator />
        <CtaSection />
      </div>
      <Footer />
      <FloatingWidgets />
    </main>
  );
}
