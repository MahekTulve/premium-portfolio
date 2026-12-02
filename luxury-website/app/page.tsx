import Hero from "@/components/Hero/Hero";
import TrustBar from "@/components/TrustBar/TrustBar";
import Services from "@/components/Services/Services";
import Work from "@/components/Work/Work";
import Stats from "@/components/Stats/Stats";
import About from "@/components/About/About";
import Testimonial from "@/components/Testimonial/Testimonial";
import CTA from "@/components/CTA/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Services />
      <Work />
      <Stats />
      <About />
      <Testimonial />
      <CTA />
    </>
  );
}
