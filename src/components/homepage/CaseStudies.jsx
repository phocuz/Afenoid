import chess from "../../assets/chess.jpg";


export default function CaseStudies() {
  return (
    <section
      className="relative text-white h-[600px] flex items-center justify-center my-10 mx-10"
      style={{
        backgroundImage:`url(${chess})`, // put image in public/images/
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative max-w-5xl mx-auto px-6 py-24">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Digital Resilience Success Stories
        </h2>
        <p className="text-lg md:text-xl text-gray-200 max-w-3xl mb-8">
          Discover how organisations have transformed their security posture
          and achieved excellence with Afenoid's guidance.
        </p>

        <a
          href="/case-studies"
          className="px-6 py-3 border border-white text-white hover:bg-white hover:text-black transition-all duration-300 inline-block"
        >
          Case Studies
        </a>
      </div>
    </section>
  );
}
