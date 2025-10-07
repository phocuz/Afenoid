import Hero from "../components/homepage/Hero";
import Optimize from "../components/homepage/Optimize";
import ExperienceStats from "../components/homepage/Experience";
import LogoSlider from "../components/homepage/LogoSlider";
import FadeInSection from "../components/homepage/FadeInSection";
import FadeInSections from "../components/homepage/FadeInSections";
import ValuesSection from "../components/homepage/ValuesSection";
import OurWaySection from "../components/homepage/OurWaySection";
import CaseStudies from "../components/homepage/CaseStudies";
import Partners from "../components/homepage/Partners";
 import Services from "../components/homepage/Services";
 import Contact from "../components/homepage/ContactUs";


export default function Homepage() {
  return (
    <div>
        <Hero />
        <Optimize />
        <ExperienceStats />
        <LogoSlider />
        <FadeInSection />
        <FadeInSections />
        <ValuesSection />
        <OurWaySection />
        <CaseStudies />
        <Partners />
        <Services />
        <Contact /> 
    </div>
  )
}
