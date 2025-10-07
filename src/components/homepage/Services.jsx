import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import consulting from "../../assets/consult.jpg";
import trust from "../../assets/trust.jpg";
import skills from "../../assets/skills.jpg";

export default function Services() {

  const { ref, inView } = useInView({
    triggerOnce: false, // change to true if you only want fade-in once
    threshold: 0.2, // how much of the element should be visible
  });
  const services = [
    {
      img: consulting,
      title: "DIGITAL TRANSFORMATION CONSULTING",
      desc: "Our consultation services help organizations leverage effective digital capabilities to stabilize, optimize, and improve business operations.",
    },
    {
      img: trust,
      title: "DIGITAL TRUST SERVICES",
      desc: "Lack of auditing erodes digital trust, hindering tech adoption, productivity, and business opportunities. It ensures compliance, mitigates risks, and builds trust.",
    },
    {
      img: skills,
      title: "DIGITAL SKILLS DEVELOPMENT",
      desc: "We support skill development in IT governance, service management, risk management, information security, cybersecurity, data privacy, and auditing.",
    },
  ];

  return (
    <section className="py-16 bg-white text-center">
      <h2 className="text-3xl font-semibold mb-12">Our Services</h2>

   
      <motion.div
          ref={ref}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto px-6"
        initial={{ opacity: 0, x: -100 }}
        animate={inView ? { opacity: 2, x: 0 } : { opacity: 0, x: -100 }}
        transition={{ duration: 1, ease: "easeOut" }} > 
        {services.map((service, idx) => (
          <div
            key={idx}
            className="bg-white "
          >
           
            <img
              src={service.img}
              alt={service.title}
              className="w-full h-56 object-cover"
            />

         
            <div className=" flex flex-col justify-between">
              <h3 className="text-lg font-semibold mb-3">{service.title}</h3>
              <p className="text-gray-700 mb-6">{service.desc}</p>

        
              <button className=" px-6 py-4 border-3 border-green-700 text-green-700 w-[50%] hover:bg-green-700 hover:text-white transition-colors duration-300">
                Learn More
              </button>
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
