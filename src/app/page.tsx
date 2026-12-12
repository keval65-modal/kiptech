import RoadChrome from "@/components/home/RoadChrome";
import RoadCanvas from "@/components/road/RoadCanvas";
import SmoothScroll from "@/components/road/SmoothScroll";
import Hero from "@/components/home/Hero";
import Journey from "@/components/home/Journey";
import Products from "@/components/home/Products";
import NightShift from "@/components/home/NightShift";
import Faq from "@/components/home/Faq";
import Contact from "@/components/home/Contact";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <RoadChrome />
      <RoadCanvas />
      <div className="relative z-10">
        <Hero />
        <Journey />
        <Products />
        <NightShift />
        <Faq />
        <Contact />
      </div>
    </>
  );
}
