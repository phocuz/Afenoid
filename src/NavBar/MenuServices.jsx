import { useState } from "react";

export default function MenuServices() {
  const [showServices, setShowServices] = useState(false);

  return (
    <div
      onMouseEnter={() => setShowServices(true)}
      onMouseLeave={() => setShowServices(false)}
      className="relative"
    >
   
      <div>
        <h1 className="cursor-pointer hover:text-green-500">Services</h1>
      </div>

  
      {showServices && (
        <div
        className={`fixed left-0 top-[65px] w-full h-[65vh] border-t-2 border-green bg-white shadow-xl z-50 transform transition-all duration-500 ease-in-out ${
          showServices
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-5 pointer-events-none"
        }`}
      >
          <div className="max-w-7xl mx-auto p-10 grid align-center grid-cols-2 gap-10">
            {/* Left side */}
            <div>
              <h2 className="text-[20px] font-light text-gray-900 mb-6">
                We strengthen your <br />organization by <br /> implementing proven <br />security
                frameworks <br /> and industry standards.
              </h2>
              <button className="bg-green-900 text-white px-6 py-3 mt-4 hover:bg-green-800 transition">
                Explore
              </button>
            </div>

            {/* Right side */}
            <div>
              <h3 className="font-bold text-gray-900 mb-4 flex items-center">
                OVERVIEW <span className="ml-2">→</span>
              </h3>
              <ul className="space-y-4">
                <li className="flex justify-between hover:underline cursor-pointer">
                  DIGITAL TRANSFORMATION CONSULTING <span>→</span>
                </li>
                <li className="flex justify-between hover:underline cursor-pointer">
                  DIGITAL TRUST SERVICES <span>→</span>
                </li>
                <li className="flex justify-between hover:underline cursor-pointer">
                  DIGITAL SKILLS DEVELOPMENT <span>→</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
