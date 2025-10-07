

export default function Enterprise() {
  return (
    <section className="w-full bg-white py-20 px-6 text-center">
      <div className="max-w-4xl mx-auto">
        {/* Heading */}
        <h1 className="text-3xl md:text-5xl font-bold text-green-950 mb-6">
          Enterprise Management Within Your Reach
        </h1>

        {/* Subtext */}
        <p className="text-lg md:text-[25px] text-gray-800 leading-relaxed mb-8">
          Transform your organization's security posture with Afeniod's <br />
          comprehensive suite of GRC services, making world-class <br /> 
          standards accessible and achievable.
        </p>

        {/* Button */}
        <a
          href="#contact"
          className="inline-block bg-green-900 text-white px-8 py-3 rounded-md text-lg font-medium shadow-md hover:bg-green-800 transition duration-300"
        >
          Schedule a Meeting
        </a>
      </div>
    </section>
  );
}
