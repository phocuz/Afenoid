
import picture from "../../assets/governors.jpeg";

export default function Hero() {
  return (
    <div>
      <section className="relative w-full h-[100vh] flex items-center">
        {/* Background Image */}
        <img
          src={picture} 
          alt="Hero Background"
          className="absolute  w-full maw-w-full h-full object-cover brightness-50"
        />

        {/* Content */}
        <div className="relative z-10 px-10 md:px-20 max-w-2xl text-white">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            Strengthening organizations,<br /> Equipping <br /> professionals.
          </h1>
          <p className="text-lg md:text-xl mb-8">
            We protect what matters most—your people, your processes and the
            technology that drives them.
          </p>

          {/* Buttons */}
          <div className="flex space-x-4">
            <button className="px-6 py-3 border-2 border-white rounded hover:bg-white hover:text-green-900 transition">
              Schedule a Meeting
            </button>
            <button className="px-6 py-3 border-2 border-white rounded hover:bg-white hover:text-green-900 transition">
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
