import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { FaUserFriends, FaUniversity, FaGlobe } from "react-icons/fa";
import { MdMedicalServices } from "react-icons/md"; 

export default function ExperienceStats() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  const stats = [
    {
      icon: <MdMedicalServices size={28} />,
      value: 200,
      suffix: "+",
      label: "IT GRC services carried out in 2024",
    },
    {
      icon: <FaUserFriends size={28} />,
      value: 1000,
      suffix: "+",
      label: "professionals trained in 2024",
    },
    {
      icon: <FaUniversity size={28} />,
      value: 13,
      suffix: "+",
      label: "years of continuous IT GRC service delivery",
    },
    {
      icon: <FaGlobe size={28} />,
      value: 50,
      suffix: "+",
      label: "countries served across the world",
    },
  ];

  return (
    <div ref={ref} className="py-12 bg-white text-center">
      <h2 className="text-xl font-medium text-gray-700 mb-10">
        Our Experience on a global scale
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {stats.map((stat, index) => (
          <div key={index} className="flex flex-col items-center">
            {/* Icon Circle */}
            <div className="w-20 h-20 flex items-center justify-center rounded-full bg-green-100 text-green-900 m-8">
              {stat.icon}
            </div>

            {/* Counter */}
            <h1 className="text-[50px] font-bold text-black-900">
              {inView && <CountUp end={stat.value} duration={2} />}
              {stat.suffix}
            </h1>

            {/* Label */}
            <p className="mt-2 text-gray-800 text-xl max-w-[200px]">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
