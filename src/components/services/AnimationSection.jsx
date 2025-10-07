import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import management from "../../assets/management.jpg";

export default function AnimationSection() {
  const { ref, inView } = useInView({
    triggerOnce: false, // change to true if you only want fade-in once
    threshold: 0.2, // how much of the element should be visible
  });

  return (
    <div >
      
       
      <motion.div
        ref={ref}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="flex center flex-col md:flex-row items-center gap-20 px-20 py-16"
      >
         {/* Left Image */}
        <img
          src={management}
          alt="Team meeting"
          className=" h-100 w-auto object-cover"
        />

                {/* right text */}
         <div className="max-w-lg">
            <h2 className="text-[40px] tracker-wider mb-4">Management System <br /> Standard</h2>
        <p className="text-[22px] mb-6 ">
         We help establish, operate, and improve <br />management system standards such as ISO <br /> 27001 (ISMS), ISO 22301 (BCMS), ISO 9001 <br /> (QMS), ISO 20000 (IT Service Management), <br /> ensuring clarity, efficiency, and compliance in <br /> organizational processes.
        </p>
         </div>
      </motion.div>

    </div>
  );
}
