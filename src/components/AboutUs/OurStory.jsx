import picture from "../../assets/skyline.jpg";

export default function OurStory() {
  return (
    <div className="w-full bg-white py-16 px-6">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Left Text Block */}
        <div>
          <h4 className="text-green-800 font-semibold uppercase mb-4">
            Our Story
          </h4>
          <p className="text-2xl md:text-3xl font-light leading-relaxed text-gray-900">
            Afenoid's story is one of innovation and commitment to digital resilience. From our early days, we have collaborated with organizations in both the public and private sectors, helping them secure their digital environments, maintain compliance, and drive sustainable growth. Our comprehensive approach extends beyond technology, but in empowering business professionals with the skills and competencies they need to succeed in a fast-evolving digital space.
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
