import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import cybersecurity from "../../assets/cybersecurity.jpg";

export default function Swift() {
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
            {/* Left text */}
         <div className="max-w-lg">
            <h2 className="text-[40px] tracker-wider mb-4">SWIFT <br /> Cybersecurity <br /> Framework</h2>
        <p className="text-[22px] mb-6 ">
        Combating fraud is a continuous challenge <br /> for the financial industry, requiring <br /> constant vigilance and proactive measures <br /> from both SWIFT and its customers. <br /> SWIFT helps financial institutions <br /> implement practices to defend against, <br /> detect, and recover from cybercrime.
        </p>
         </div>

         {/* Right Image */}
        <img
          src={cybersecurity}
          alt="Team meeting"
          className=" h-100 w-auto object-cover"
        />


      </motion.div>

    </div>
  );
}
