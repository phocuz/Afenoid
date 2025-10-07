import picture from "../../assets/ourteam.jpg";

export default function Purpose() {
  return (
    <div className="w-full bg-white py-16 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        

    {/* Left Image */}
        <div>
          <img
            src={picture}
            alt="Mission"
            className="w-full h-auto object-cover"
          />
        </div>

        {/* Right Text Block */}
        <div>
          <h4 className="text-green-800 font-semibold uppercase mb-4">
            Our Purpose
          </h4>
          <p className="text-2xl md:text-3xl font-light leading-relaxed text-gray-900">
                To help digital-age organisations become more resilient and equip their 
                professionals everywhere to become more competent.
          </p>
        </div>

        
      </div>
    </div>
  );
}
