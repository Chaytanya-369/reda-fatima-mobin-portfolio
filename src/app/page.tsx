import Hero from "@/components/Hero";
import About from "@/components/sections/About";
import Journey from "@/components/sections/Journey";
import Work from "@/components/sections/Work";
import WorkIndex from "@/components/WorkIndex";
import Process from "@/components/sections/Process";
import Recognition from "@/components/sections/Recognition";
import Photography from "@/components/sections/Photography";
import Writing from "@/components/sections/Writing";
import Contact from "@/components/sections/Contact";

/** Running order follows the navigation: About → Work → Index → Photography → Writing → Contact. */
export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Journey />
      <Work />
      <WorkIndex />
      <Process />
      <Recognition />
      <Photography />
      <Writing />
      <Contact />
    </>
  );
}
