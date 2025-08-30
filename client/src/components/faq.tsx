import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

interface ChatFaq {
  id: string;
  question: string;
  answer: string;
  isActive: boolean;
  order: number;
}

export function FAQ() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const { data: faqs, isLoading } = useQuery<ChatFaq[]>({
    queryKey: ["chat", "faqs"],
    queryFn: async () => {
      const response = await fetch("/api/chat/faqs");
      if (!response.ok) throw new Error("Failed to fetch FAQs");
      return response.json();
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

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
          {isLoading ? (
            // Loading skeleton
            [...Array(5)].map((_, index) => (
              <div key={index} className="neumorphism rounded-xl overflow-hidden animate-pulse">
                <div className="px-6 py-6">
                  <div className="h-6 bg-nexus-surface rounded w-3/4"></div>
                </div>
              </div>
            ))
          ) : faqs && faqs.length > 0 ? (
            faqs.filter(faq => faq.isActive).map((faq, index) => (
              <div key={faq.id} className="neumorphism rounded-xl overflow-hidden">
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
            ))
          ) : (
            <div className="text-center py-8">
              <p className="text-nexus-text-secondary">No FAQs available at the moment.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
