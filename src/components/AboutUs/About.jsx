
import picture from "../../assets/investopedia.jpg";

export default function About() {
  return (
    <div>
      <section className="relative w-full h-[90vh] flex justify-center items-center">
              {/* Background Image */}
              <img
                src={picture} 
                alt="Hero Background"
                className="absolute  w-full maw-w-full h-full object-cover brightness-50"
              />
       
              < div className="absolute inset-0 bg-green-900/10"></div>
              {/* Content */}
              <div className="relative  px-10 md:px-20   text-white">
                <h1 className="text-[25px] sm:text-[35px] text-center md:text-[45px] mb-2  ">
                  About NGF Investopedia?  
                </h1>
                  <p className="text-center text-[20px] leading-2 sm:text-[25px] md:text-[35px]">Let's explore opportunities that meet your needs.</p>
      
              </div>
            </section>
    </div>
  )
}
