import logo from "../../assets/logo.png";
import cavista from "../../assets/cavista.png";
import undp from "../../assets/united.jpeg";
import mofi from "../../assets/ministry.png";


export default function Partners() {
  const partners = [
    { src: logo, alt: "logo" },
    { src:  cavista, alt: "CAVISTA" },
    { src:  undp, alt: "UNDP" },
    { src:  mofi, alt: "MOFI" },
    { src:  logo, alt: "CHESS" },
  ];

  return (
    <section className="py-12 bg-white text-center">
      <h2 className="text-[45px]  font-thin my-20">Partnering for Excellence</h2>

      {/* Logos Row */}
      <div className="flex flex-wrap items-center justify-center gap-10 mb-10">
        {partners.map((partner, idx) => (
          <div key={idx} className="inline-block">
            <img
              src={partner.src}
              alt={partner.alt}
              className="h-4 md:h-8 lg:h-12  transition-transform duration-300 ease-in-out hover:-translate-y-2"
            />
          </div>
        ))}
      </div>

      {/* Description */}
      <p className="max-w-3xl mx-auto text-[20px] leading-relaxed py-15">
        We collaborate with industry-leading technology providers and certification bodies 
        to <br /> deliver comprehensive services. Our partnerships enhance our service delivery, <br /> 
        ensuring you receive validated expertise for your compliance journey.
      </p>
    </section>
  );
}
