import Hero from "@/components/sections/Hero";
import Products from "@/components/sections/Products";
import Stats from "@/components/sections/Stats";
import WhyChoose from "@/components/sections/WhyChoose";
import Process from "@/components/sections/Process";
import Industries from "@/components/sections/Industries";
import Technologies from "@/components/sections/Technologies";
import Services from "@/components/sections/Services";
import CaseStudies from "@/components/sections/CaseStudies";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import Blog from "@/components/sections/Blog";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Products />
      <Stats />
      <WhyChoose />
      <Process />
      <Industries />
      <Technologies />
      <Services />
      <CaseStudies />
      <Testimonials />
      <FAQ />
      <Blog />
      <Contact />
    </>
  );
}
