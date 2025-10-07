import CountUp from 'react-countup'
import About from '../components/AboutUs/About'
import Mission from '../components/AboutUs/Mission'
import Purpose from '../components/AboutUs/Purpose'
import Strengthening from '../components/AboutUs/Strenghtening'
import Count from '../components/AboutUs/Count'
import OurStory from '../components/AboutUs/OurStory'
import OurTeam from '../components/AboutUs/OurTeam'
import ValuesSection from '../components/homepage/ValuesSection'
import Ngf from '../components/services/Ngf'
import Enterprise from '../components/AboutUs/Enterprise'
import Journey from '../components/resources/Journey'
import FAQSection from '../components/AboutUs/FAQSection'
import Contact from '../components/homepage/ContactUs'

export default function AboutUs() {
  return (
    <div>
      <About />
      <Mission />
      <Purpose />
      <Strengthening />
      <Count />
      <Ngf />
      <Enterprise />
      <OurStory />
      <OurTeam />
      <ValuesSection />
      <Journey />
      <FAQSection />
      <Contact />
    </div>
  )
}
