
import picture from "../../assets/office.jpg";
import Button from "../Button";

export default function Bronchure() {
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
          <h1 className="text-[25px] sm:text-[35px] md:text-[45px] mb-2  ">
            Want to know more about our services?  
          </h1>
            <p className="text-center text-[18px] sm:text-[20px] md:text-[25px]">Let's explore opportunities that meet your needs.</p>
          {/* Buttons */}       
          
            <div className="flex justify-center mt-6">
                <button className="px-6 py-3 border-2 border-white  bg-green-900 hover:bg-white hover:text-green-900 transition opacity-80">
              Download brochure
            </button>
            </div>

        </div>
      </section>
    </div>
  )
}
