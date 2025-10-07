import picture from "../../assets/skyline.jpg";

export default function Mission() {
  return (
    <div className="w-full bg-white py-16 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Left Text Block */}
        <div>
          <h4 className="text-green-800 font-semibold uppercase mb-4">
            Our Mission
          </h4>
          <p className="text-2xl md:text-3xl font-light leading-relaxed text-gray-900">
            To become a global brand of African origin, that is trusted,
            respected, and preferred in every market we serve.
          </p>
        </div>

        {/* Right Image */}
        <div>
          <img
            src={picture}
            alt="Mission"
            className="w-full h-auto object-cover"
          />
        </div>
      </div>
    </div>
  );
}
