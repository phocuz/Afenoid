import { FiCheckCircle, FiRefreshCcw, FiSmile, FiBriefcase } from "react-icons/fi";

const values = [
  {
    icon: <FiCheckCircle className="w-10 h-10 text-green-800" />,
    title: "CREDIBLE",
    description:
      "We are ethical, competent, proficient, professional, authentic, honest, trustworthy and reliable.",
  },
  {
    icon: <FiRefreshCcw className="w-10 h-10 text-green-800" />,
    title: "AGILE",
    description:
      "We are responsive, astute, enthusiastic, adaptable, dynamic, diligent and resilient.",
  },
  {
    icon: <FiSmile className="w-10 h-10 text-green-800" />,
    title: "RESPECTFUL",
    description:
      "We are relationship-centred, kind, compassionate, empathetic and friendly.",
  },
  {
    icon: <FiBriefcase className="w-10 h-10 text-green-800" />,
    title: "ENTERPRISING",
    description:
      "We are profitable, resourceful, capable, creative and courageous.",
  },
];

export default function ValuesSection() {
  return (
    <section className="py-16 bg-white text-center">
      <h2 className="text-3xl font-bold text-green-900 mb-4">Our Values</h2>
      <p className="text-gray-600 mb-12">
        Here's how we CARE for your security solutions
      </p>

      <div className="grid gap-10 md:grid-cols-4 max-w-6xl mx-auto">
        {values.map((value, index) => (
          <div key={index} className="flex flex-col items-center text-center">
            <div className="flex items-center justify-center w-20 h-20 rounded-full bg-green-100 mb-4">
              {value.icon}
            </div>
            <h3 className="text-lg font-semibold text-green-900 mb-2">
              {value.title}
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              {value.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
