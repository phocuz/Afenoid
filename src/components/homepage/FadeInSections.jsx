import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import image from "../../assets/ahmad.jpg";

export default function FadeInSections() {
  const { ref, inView } = useInView({
    triggerOnce: false, // change to true if you only want fade-in once
    threshold: 0.2, // how much of the element should be visible
  });

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 row items-center gap-8 px-8 py-16">


         {/* Left Image */}
      <motion.div
        ref={ref}
        initial={{ opacity: 0, x: -100 }}
        animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 100 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <img
          src={image}
          alt="Team meeting"
          // className="rounded-lg shadow-lg"
        />
      </motion.div>
      
      {/* Right Text */}
      <motion.div
        ref={ref}
        initial={{ opacity: 0, x: -100 }}
        animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x:100 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <h2 className="text-3xl font-bold mb-4">We prioritize the reliability of digital systems, services, and transactions.</h2>
        <ul className="text-lg mb-6">
          <li>
            Digital Strategy
          </li>
          <li>
            Performance Improvement
          </li>
          <li>
            Compliance Assurance
          </li>
          <li>
            Competence Development
          </li>
        </ul>
        <button className="bg-green-900 text-white px-6 py-3 rounded">
          Learn More
        </button>
      </motion.div>

    </div>
  );
}
