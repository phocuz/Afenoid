import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import card from "../../assets/card.jpg";

export default function PaymentCard() {
  const { ref, inView } = useInView({
    triggerOnce: false, 
    threshold: 0.2, 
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
          src={card}
          alt="Team meeting"
          className=" h-100 w-auto object-cover"
        />

                {/* right text */}
         <div className="max-w-lg">
            <h2 className="text-[35px] mb-4">Payment Card <br /> Industry Data <br /> Security Standard <br /> (PCI DSS)</h2>
        <p className="text-[22px] mb-6 ">
         As a Qualified Security Assessor <br /> Company for the Payment Card Industry <br /> Data Security Standard, we validate the <br /> scope of the card data environment and its <br /> compliance against the PCIDSS.
        </p>
         </div>
      </motion.div>

    </div>
  );
}
