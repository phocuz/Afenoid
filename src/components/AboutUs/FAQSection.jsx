

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const faqs = [
  {
    question: "What is Afeniod About?",
    answer:
      "Afeniod specializes in enterprise security, governance, risk, and compliance (GRC) solutions to help organizations achieve world-class standards."
  },
  {
    question: "What services does Afeniod offer?",
    answer:
      "Established in 2011, Afenoid Enterprise Limited is a Business and Technology service firm, that enables credible solutions to organizations and individuals for cyber resilience, digital trust, competence development, and managed services. Our top clients are dominant players in sub-Saharan Africa and the Middle East."
  },
  {
    question: "What management system, standards, and frameworks does Afeniod provide?",
    answer:
      "Digital Strategy: We orchestrate and catalyse your digital transformation investments from conceptualization to value realization.Performance Improvement: We accelerate your cybersecurity maturity and help to minimize your breach likelihood.Compliance Assurance: We supply capabilities you need to adopt, adapt and optimize regulatory frameworks and comply with industry standards. Competence Development: We train and mentor your personnel to comply with various Governance, Information Technology, Cybersecurity, and Privacy requirements across global markets."
  },
  {
    question: "Who does Afeniod serve?",
    answer :[
    "Financial Institutions",
    "Government Agencies",
    "Technology Companies",
    "Telecommunications Providers",
    "Manufacturing and Supply Chain",
    "Small and Medium Enterprises (SMEs)"
  ]
  }
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full bg-gray-50 py-16 px-6">
      <div className="max-w-3xl mx-auto text-center mb-12">
        <h2 className="text-3xl font-bold text-green-950 mb-4">
          FREQUENTLY ASKED QUESTIONS
        </h2>
        <p className="text-gray-700">
          Can't find the answer you're looking for? Reach out to our service
          support team at{" "}
          <a
            href="mailto:serveme@afeniod.com"
            className="text-green-700 font-medium hover:underline"
          >
            serveme@afeniod.com
          </a>
        </p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className=" bg-white"
          >
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full flex justify-between items-center px-6 py-4 text-left text-lg font-medium text-green-900 hover:bg-gray-100 transition"
            >
              {faq.question}
              {openIndex === index ? (
                <ChevronUp className="w-5 h-5 text-green-700" />
              ) : (
                <ChevronDown className="w-5 h-5 text-green-700" />
              )}
            </button>

           {openIndex === index && (
            <div className="mt-2 text-gray-700">
              {Array.isArray(faq.answer) ? (
                <ul className="list-disc pl-6 space-y-2">
                  {faq.answer.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p>{faq.answer}</p>
              )}
            </div> )}

          </div>
        ))}
      </div>
    </section>
  );
}
