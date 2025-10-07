import { useState } from "react";

export default function AboutUs() {
  const [showAbout, setShowAbout] = useState(false);


  return (
    <div
      onMouseEnter={() => setShowAbout(true)}
      onMouseLeave={() => setShowAbout(false)}
      className="relative"
    >
   
      <div>
        <h1 className="cursor-pointer hover:text-green-500">About Us</h1>
      </div>

  
      {showAbout && (
        <div
        className={`fixed left-0 top-[65px] w-full h-[65vh] border-t-2 border-green bg-white shadow-xl z-50 transform transition-all duration-500 ease-in-out ${
          showAbout
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-5 pointer-events-none"
        }`}
      >
          <div className="max-w-7xl mx-auto p-10 grid align-center grid-cols-2 gap-10">
            {/* Left side */}
            <div>
              <h2 className="text-[20px] font-light text-gray-900 mb-6">
                Learn more about Afenoid— <br />our purpose, story, and the <br /> organizations we work with— <br />brand explore opportunities that <br />can benefit your organization.
              </h2>
              <button className="bg-green-900 text-white px-6 py-3 mt-4 hover:bg-green-800 transition">
                Explore
              </button>
            </div>

            {/* Right side */}
            <div className="uppercase">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center">
              Our Purpose <span className="ml-2">→</span>
              </h3>
              <ul className="space-y-4">
                <li className="flex justify-between  cursor-pointer">
                  Corporate company profile <span>→</span>
                </li>
                <li className="flex justify-between  cursor-pointer">
                  Frequently asking questions <span>→</span>
                </li>
                <li className="flex justify-between  cursor-pointer">
                  Client page <span>→</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
