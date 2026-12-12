import RoadChrome from "@/components/home/RoadChrome";
import RoadCanvas from "@/components/road/RoadCanvas";
import SmoothScroll from "@/components/road/SmoothScroll";
import Hero from "@/components/home/Hero";
import Journey from "@/components/home/Journey";
import Products from "@/components/home/Products";
import NightShift from "@/components/home/NightShift";
import Faq from "@/components/home/Faq";
import Contact from "@/components/home/Contact";
import Intro from "@/components/intro/Intro";
import { INTRO_KEY } from "@/lib/intro";
import KipGuide from "@/components/mascot/KipGuide";

// Runs before first paint: skip the intro on repeat visits this session,
// and when someone lands on a specific section (e.g. /#contact).
const introGate = `try{if(sessionStorage.getItem("${INTRO_KEY}")==="seen"||location.hash){document.documentElement.classList.add("intro-seen")}}catch(e){}`;

export default function Home() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: introGate }} />
      <noscript>
        <style>{"#kip-intro{display:none}"}</style>
      </noscript>
      <Intro />
      <SmoothScroll />
      <RoadChrome />
      <RoadCanvas />
      <KipGuide />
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
