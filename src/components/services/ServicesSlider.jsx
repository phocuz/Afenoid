import { useState } from 'react';
import { HandCoins, Timer, Shield, Route, Building2, BarChart3 } from 'lucide-react';

export default function ServicesSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const services = [
    {
      icon: <HandCoins size={48} />,
      title: "Value Realization",
      description: "We orchestrate and catalyze your digital transformation investments from conceptualization to value realization."
    },
    {
      icon: <Timer size={48} />,
      title: "Acceleration",
      description: "We accelerate your cybersecurity maturity and help to minimize your breach likelihood."
    },
    {
      icon: <Shield size={48} />,
      title: "Trustworthiness",
      description: "We improve the trustworthiness of your business processes and digital controls."
    },
    {
      icon: <Route size={48} />,
      title: "Capability & Strategy",
      description: "We help to crystallize organizational digital capabilities and strategic opportunities."
    },
    {
      icon: <Building2 size={48} />,
      title: "Enterprise Strength",
      description: "We help to eliminate enterprise weaknesses caused by people, practices, and digital technology."
    },
    {
      icon: <BarChart3 size={48} />,
      title: "Optimization",
      description: "We supply capabilities to effectively adopt, adapt, and comply with regulatory frameworks with industry standards."
    }
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % services.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + services.length) % services.length);
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  // Calculate visible slides based on screen
  const getVisibleSlides = () => {
    // On desktop, show 3 slides
    return [
      services[currentIndex],
      services[(currentIndex + 1) % services.length],
      services[(currentIndex + 2) % services.length]
    ];
  };

  // the width here is changed to 70rem from 80rem to better fit 3 cards and reduce empty space on larger screens...max-w-7xl for initial, 
  return (
    <div className="w-full py-16">
      <div className="max-w-[90rem] mx-6 px-6">
        {/* Desktop View - 3 cards */}
        <div className="hidden w-[70rem] md:grid md:grid-cols-3 gap-6">
          {getVisibleSlides().map((service, idx) => (
            <div
              key={idx}
              className="bg-green-900 text-white p-8  min-h-[400px] flex flex-col"
            >
              <div className="mb-6">{service.icon}</div>
              <h3 className="text-3xl font-light mb-4">{service.title}</h3>
              <p className="text-lg leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>

        {/* Mobile View - 1 card */}
        <div className="md:hidden">
          <div className="bg-green-900 text-white p-8 rounded-lg min-h-[400px] flex flex-col">
            <div className="mb-6">{services[currentIndex].icon}</div>
            <h3 className="text-3xl font-light mb-4">{services[currentIndex].title}</h3>
            <p className="text-lg leading-relaxed">{services[currentIndex].description}</p>
          </div>
        </div>

        {/* Navigation Arrows */}
        <div className="flex justify-center items-center gap-4 mt-8">
          <button
            onClick={prevSlide}
            className="w-12 h-12 rounded-full border-2 border-green-900 text-green-900 flex items-center justify-center hover:bg-green-900 hover:text-white transition"
            aria-label="Previous slide"
          >
            ←
          </button>

          {/* Dots */}
          <div className="flex gap-2">
            {services.map((_, idx) => (
              <button
                key={idx}
                onClick={() => goToSlide(idx)}
                className={`w-3 h-3 rounded-full transition ${
                  idx === currentIndex ? 'bg-green-900' : 'bg-gray-300'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            className="w-12 h-12 rounded-full border-2 border-green-900 text-green-900 flex items-center justify-center hover:bg-green-900 hover:text-white transition"
            aria-label="Next slide"
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}