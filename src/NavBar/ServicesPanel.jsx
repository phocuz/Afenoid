

function ServicesPanel  () {
  return (
    <div className=" absolute left-0 top-full mt-2 w-full bg-white shadow-lg p-10 grid grid-cols-2 gap-10">
      {/* Left side */}
      <div>
        <h2 className="text-2xl font-light text-gray-900 mb-6">
          We strengthen your organization by implementing proven security
          frameworks and industry standards.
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
  );
};

export default ServicesPanel;
