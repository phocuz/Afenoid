import { NavLink } from "react-router-dom";
import resilience from "../../assets/resilience.jpg";


export default function Journey() {
  return (
    <section
      className="relative text-white h-[600px] my-10 mx-10"
      style={{
        backgroundImage:`url(${resilience})`, 
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative max-w-5xl mx-auto px-6 py-24 ">
        <h2 className="text-4xl md:text-5xl font-semibold tracker-wider leading-[1.3] mb-4">
          Let’s Be Part of Your <br /> Journey Towards <br /> Resilience
        </h2>
        <p className="text-lg sm:text-xl md:text-[30px] font-semibold text-gray-200 max-w-3xl mb-8">
          Discover our service offerings and our <br /> approach in addressing risks across people, <br /> processes, and technology.
        </p>

        <NavLink
          to="/case-studies"
          className="px-8 py-4 border-2 border-white text-white text-xl hover:bg-green-800 transition-all duration-300 inline-block"
        >
          Download Profile
        </NavLink>
      </div>
    </section>
  );
}
