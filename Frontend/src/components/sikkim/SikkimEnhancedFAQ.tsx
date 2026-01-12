import React, { useState } from 'react';
import { AnimatedSection } from '../common/AnimatedSection';

const ChevronDownIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
  </svg>
);

const faqs = [
  {
    question: "Can I file RTI online for Sikkim Government departments?",
    answer: "Yes, you can file RTI applications for all Sikkim Government departments online through FileMyRTI. We handle drafting, submission, fee payment, and tracking for departments like Secretariat, Home, Finance, Revenue, Police, Education, Health, Public Works, and all other Sikkim state departments without requiring you to visit any office.",
  },
  {
    question: "What is the RTI application fee in Sikkim?",
    answer: "The RTI application fee in Sikkim is ₹10 for state government departments. Citizens holding BPL (Below Poverty Line) cards are exempted from paying the fee. We handle the fee payment process for you when filing your RTI application.",
  },
  {
    question: "How long does Sikkim State Information Commission take to respond?",
    answer: "As per the RTI Act 2005, the Public Information Officer (PIO) of Sikkim Government departments must provide information within 30 days from the date of receipt. For matters concerning life and liberty, the response must be provided within 48 hours. If no response is received, you can file a first appeal to the Sikkim State Information Commission.",
  },
  {
    question: "Do I need to visit Sikkim Secretariat or district offices to file RTI?",
    answer: "No, you don't need to visit any Sikkim government office including the Secretariat in Gangtok or district offices. The RTI filing process can be completed fully online with assistance from FileMyRTI. We handle all paperwork, submission to the correct department, fee payment, and tracking for you.",
  },
  {
    question: "Which Sikkim Government departments accept RTI applications?",
    answer: "You can file RTI applications for all Sikkim Government departments including Secretariat, Home Department, Finance, Planning & Development, Revenue, Land Revenue & Disaster Management, Police, Fire Services, Prisons, Education, Health & Family Welfare, Public Works, Urban Development, Rural Development, Agriculture, Commerce & Industries, Tourism & Civil Aviation, Forest & Environment, Information Technology, Transport, Power, Water Resources, Social Welfare, and all other state departments.",
  },
  {
    question: "Can I file RTI for Sikkim district collectorates and sub-divisional offices?",
    answer: "Yes, you can file RTI applications for district-level offices in all four districts of Sikkim - Gangtok District, Pakyong District, Mangan District, and Gyalshing District. This includes district collectorates, sub-divisional offices, and other district-level departments.",
  },
  {
    question: "What information can I request from Sikkim Government through RTI?",
    answer: "You can request any information held by Sikkim Government departments including government decisions, policies, public expenditure, service delivery status, project details, official records, documents, land records, scheme benefits, and any other information that is not exempted under the RTI Act 2005.",
  },
  {
    question: "Can I file RTI anonymously for Sikkim departments?",
    answer: "Yes, we offer anonymous RTI filing services for Sikkim Government departments where your identity is protected throughout the process. Our team files the application on behalf of our organization, ensuring your privacy while exercising your right to information. This is particularly useful for sensitive queries.",
  },
  {
    question: "What if Sikkim State Information Commission doesn't respond or I'm unsatisfied?",
    answer: "If you don't receive a response within 30 days from Sikkim Government departments or are unsatisfied with the reply, you can file a first appeal to the Sikkim State Information Commission within 30 days. If still unsatisfied, you can file a second appeal. FileMyRTI assists with drafting and filing appeals to ensure proper follow-up.",
  },
  {
    question: "How do I file RTI for Sikkim Municipal Corporation or local bodies?",
    answer: "Yes, you can file RTI applications for Sikkim municipal bodies including Gangtok Municipal Corporation and other local bodies. These are public authorities under the RTI Act and must provide information. FileMyRTI can help you file RTI applications to these local bodies as well.",
  },
];

export const SikkimEnhancedFAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 md:py-20" style={{ backgroundColor: '#E0EDF5' }}>
      <div className="container-responsive max-w-7xl mx-auto px-4">
        <AnimatedSection animation="fadeIn" delay={200}>
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-serif font-semibold text-gray-900 tracking-wide mb-6">
              Got Questions? We Have Answers
            </h2>
            <p className="text-base md:text-lg font-normal text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Everything you need to know about RTI filing in Sikkim
            </p>
          </div>
        </AnimatedSection>

        <AnimatedSection animation="fadeIn" delay={400}>
          <div className="max-w-3xl mx-auto">
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <AnimatedSection key={index} animation="slideUp" delay={500 + index * 50}>
                  <div className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                  aria-expanded={openIndex === index}
                  aria-controls={`faq-answer-${index}`}
                >
                  <span className="font-medium text-gray-900 pr-4">{faq.question}</span>
                  <ChevronDownIcon
                    className={`w-5 h-5 text-gray-500 flex-shrink-0 transition-transform ${
                      openIndex === index ? 'transform rotate-180' : ''
                    }`}
                  />
                </button>
                {openIndex === index && (
                  <div id={`faq-answer-${index}`} className="px-6 pb-5 animate-fadeIn" role="region">
                    <p className="text-gray-600 font-normal leading-relaxed">{faq.answer}</p>
                  </div>
                )}
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

