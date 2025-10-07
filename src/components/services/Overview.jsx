import { motion } from "framer-motion";
import ServicesSlider from "./ServicesSlider";
import AnimationSection from "./AnimationSection";
import Swift from "./Swift";
import PaymentCard from "./PaymentCard";
import Ngf from "./Ngf";
import Partners from "../homepage/Partners";
import Competence from "./Competence"
import OurWaySection from "../homepage/OurWaySection";
import Conversation from "./Conversation";

export default function Overview() {
  return (
    <div>
      <motion.div
      initial={{ opacity: 0, scale: 0.8 }}   
      animate={{ opacity: 1, scale: 1 }}     
      exit={{ opacity: 0, scale: 0.8 }}      
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="text-center space-y-6 px-6 max-w-3xl mx-auto my-40"
    >
      <div>
        <h2 className="text-[35px] mb-4">How We Serve Our Clients</h2>
      <p className="text-[28px] text-gray-700">
        Implement sustainable security practices that protect your  <br /> organization today
        while preparing for tomorrow's challenges.
      </p>
      </div>
    </motion.div>
    <ServicesSlider />
      <AnimationSection />
      <Swift />
      <PaymentCard />
      <Ngf />
      <Partners />
      <Competence />
      <OurWaySection />
      <Conversation />
    </div>
  );
}
