import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function FadeInSection() {
  const { ref, inView } = useInView({
    triggerOnce: false, // change to true if you only want fade-in once
    threshold: 0.2, // how much of the element should be visible
  });

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8 px-8 py-16">
      
      {/* Left Text */}
      <motion.div
        ref={ref}
        initial={{ opacity: 0, x: -100 }}
        animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -100 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <h2 className="text-3xl font-bold mb-4">Protect What Matters Most</h2>
        <p className="text-lg mb-6">
          We strengthen your organization by implementing proven security 
          frameworks and industry standards. Our comprehensive approach addresses 
          risks across your people, processes, and technology.
        </p>
        <button className="bg-green-900 text-white px-6 py-3 rounded">
          Learn More
        </button>
      </motion.div>

      {/* Right Image */}
      <motion.div
        ref={ref}
        initial={{ opacity: 0, x: 100 }}
        animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 100 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <img
          src="https://images.pexels.com/photos/1181355/pexels-photo-1181355.jpeg"
          alt="Team meeting"
          // className="rounded-lg shadow-lg"
        />
      </motion.div>
    </div>
  );
}
