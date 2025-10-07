import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import information from "../../assets/payment.jpg";
import business from "../../assets/bitcoin.jpg";
import certified from "../../assets/fintech.jpg";

export default function Case() {

  const { ref, inView } = useInView({
    triggerOnce: false, // change to true if you only want fade-in once
    threshold: 0.2, // how much of the element should be visible
  });
  const services = [
    {
      img: information,
      title: "Securing Fintech for Multi-Market Compliance",
      desc: "A peer-to-peer payment fintech overcame data breach concerns and achieved ISO 27001 certification, strengthening security with advanced encryption, access controls, and third-party risk assessments.",
      additional:"ISO 27001"
    },
    {
      img: business,
      title: "Ensuring Resilience in Cryptocurrency Exchanges",
      desc: "A cryptocurrency exchange adopted ISO 22301 to safeguard operations during cyberattacks and market volatility, achieving uninterrupted service and improved crisis management.",
      additional:"ISO 22301"
    },
    {
      img: certified,
      title: "Securing National Payment Transactions",
      desc: "A payment switch provider implemented PCI DSS to encrypt transaction data and conduct regular scans, ensuring secure processing across financial institutions.",
      additional:"CRISC"
    },
  ];

  return (
    <section className="py-16 bg-white text-center">
      <h2 className="text-[40px] tracker-widest leading-[2] my-12 ">Case Studies</h2>
   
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

         
            <div className=" flex flex-col justify-between ">
             <div className="text-green-800 text-start my-4">
            <h3 className="text-[25px]  mb-3 ">{service.title}</h3>
              {/* <h2 className="py-2">({service.additional})</h2> */}
              <p className=" mb-6">{service.desc}</p>
             </div>

        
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
