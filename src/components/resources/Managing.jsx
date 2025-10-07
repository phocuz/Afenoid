import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import information from "../../assets/information.jpg";
import business from "../../assets/business.jpg";
import certified from "../../assets/certified.jpg";
export default function Managing() {

    const { ref, inView } = useInView({
    triggerOnce: false, // change to true if you only want fade-in once
    threshold: 0.2, // how much of the element should be visible
  });

  const services = [
      {
        img: information,
        title: "Information Security Management System",
        desc: "Our consultation services help organizations leverage effective digital capabilities to stabilize, optimize, and improve business operations.",
        additional:"ISO 27001"
      },
      {
        img: business,
        title: "Business Continuity Management System",
        desc: "Lack of auditing erodes digital trust, hindering tech adoption, productivity, and business opportunities. It ensures compliance, mitigates risks, and builds trust.",
        additional:"ISO 22301"
      },
      {
        img: certified,
        title: "Certified in Risk and Information Systems Control",
        desc: "We support skill development in IT governance, service management, risk management, information security, cybersecurity, data privacy, and auditing.",
        additional:"CRISC"
      },
    ];
  
  return (
    <div className="my-10">

    <div className="text-center space-y-6 px-6 max-w-3xl mx-auto my-30">
         <h1 className="text-[40px] text-green-950 tracking-wider ">
        Managing Change to Drive <br />Organizational Transformation
      </h1>
    </div>
     <motion.div
          ref={ref}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl my-10 mx-auto px-6"
        initial={{ opacity: 0, x: 100 }}
        animate={inView ? { opacity: 2, x: 0 } : { opacity: 0, x: 100 }}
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

         
            <div className=" flex flex-col justify-between ">
             <div className="text-green-800 text-start my-4">
            <h3 className="text-[25px]  mb-3 ">{service.title}</h3>
              <h2 className="py-2">({service.additional})</h2>
              <p className=" mb-6">{service.desc}</p>
             </div>

        
              <button className=" px-6 py-4 border-3 border-green-700 text-green-700 w-[50%] hover:bg-green-700 hover:text-white transition-colors duration-300">
                Learn More
              </button>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  )
}
