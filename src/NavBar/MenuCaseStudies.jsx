import { useState } from "react";

export default function CaseStudies() {
  const [showCase, setShowCase] = useState(false);


  return (
    <div
      onMouseEnter={() => setShowCase(true)}
      onMouseLeave={() => setShowCase(false)}
      className="relative"
    >
   
      <div>
        <h1 className="cursor-pointer hover:text-green-500">Case Studies</h1>
      </div>

  
      {showCase && (
        <div
        className={`fixed left-0 top-[65px] w-full h-[65vh] border-t-2 border-green bg-white shadow-xl z-50 transform transition-all duration-500 ease-in-out ${
          showCase
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-5 pointer-events-none"
        }`}
      >
          <div className="max-w-7xl mx-auto p-10 grid align-center grid-cols-2 gap-10">
            {/* Left side */}
             
            <div>
              <h2 className="text-[20px] font-light text-gray-900 mb-6">
                Discover how organisations <br />have transformed their security <br /> posture and achieved <br /> excellence with Afenoid's guidance. 
              </h2>
              <button className="bg-green-900 text-white px-6 py-3 mt-4 hover:bg-green-800 transition">
                Explore
              </button>
            </div>

 
            {/* Right side */}
            <div className="uppercase">
              <h3 className="font-bold text-gray-900  mb-4 flex items-center">
               All<span className="ml-2">→</span>
              </h3>
              <ul className="space-y-4">
                <li className="flex justify-between  cursor-pointer">
                  Payment card industry data security standard (pci dss) <span>→</span>
                </li>
                <li className="flex justify-between  cursor-pointer">
                  isms (iso 27001) <span>→</span>
                </li>
                <li className="flex justify-between  cursor-pointer">
                 bcms (iso 22301) <span>→</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
