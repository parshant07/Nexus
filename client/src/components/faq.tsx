import { useState } from "react";
import { ChevronDown } from "lucide-react";

export function FAQ() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqs = [
    {
      question: "What technologies do you specialize in?",
      answer: "We specialize in AI/ML technologies, React Native, Flutter, Node.js, Python, cloud platforms (AWS, Azure), and modern web frameworks. Our team stays current with the latest technologies to deliver cutting-edge solutions."
    },
    {
      question: "How long does a typical project take?",
      answer: "Project timelines vary based on complexity and scope. Simple mobile apps typically take 2-3 months, while complex enterprise solutions may require 6-12 months. We provide detailed timelines during the planning phase."
    },
    {
      question: "Do you provide ongoing support and maintenance?",
      answer: "Yes, we offer comprehensive support and maintenance packages including bug fixes, security updates, performance optimization, and feature enhancements. Our support team is available 24/7 for critical issues."
    },
    {
      question: "What is your development process?",
      answer: "We follow an agile development methodology with regular sprints, client feedback sessions, and iterative improvements. Our process includes discovery, planning, design, development, testing, and deployment phases with full transparency throughout."
    },
    {
      question: "How do you ensure project security and IP protection?",
      answer: "We implement strict security protocols including NDAs, secure development environments, encrypted communications, and compliance with industry standards. Your intellectual property is fully protected throughout the development process."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-nexus-surface">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-nexus-text">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-lg text-nexus-text-light">
            Get answers to the most common questions about our services and development process.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="neumorphism rounded-xl overflow-hidden">
              <button
                className="w-full px-6 py-6 text-left flex justify-between items-center hover:bg-nexus-bg/50 transition-colors"
                onClick={() => toggleFAQ(index)}
              >
                <span className="text-lg font-semibold text-nexus-text">{faq.question}</span>
                <ChevronDown
                  className={`w-6 h-6 transition-transform text-nexus-primary icon-3d ${
                    openFAQ === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openFAQ === index && (
                <div className="px-6 pb-6">
                  <p className="text-nexus-text-light">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
