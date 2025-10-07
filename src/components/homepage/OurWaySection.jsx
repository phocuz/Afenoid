import chess from "../../assets/chess.jpg";


export default function OurWaySection() {
  return (
    <section
      className="relative bg-green-950 text-white my-10 mx-10"
      style={{
        backgroundImage: `url(${chess})`, 
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      
      <div className="absolute inset-0 bg-green-900/80"></div>

      <div className="relative max-w-6xl mx-auto px-6 py-24 flex flex-col md:flex-row items-center justify-center gap-8">
    
        <div className="md:w-2/3">
          <h2 className="text-[45px] mb-4">Our Way</h2>
          <p className="text-lg text-gray-200">
            Here's why we are the best provider for your IT governance,<br /> risk,
            and compliance solutions.
          </p>
        </div>

        <div className="mt-6 md:mt-0">
          <a
            href="/about"
            className="px-6 py-3 bg-[#027357] border border-white-20px text-white hover:bg-[#1e431b] transition-all duration-300"
          >
            About Us
          </a>
        </div>
      </div>
    </section>
  );
}
