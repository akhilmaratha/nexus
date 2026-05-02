"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "How do I start learning on Nexus?",
    answer:
      "Create your account, choose a course or plan, and begin immediately with guided lessons and quizzes.",
  },
  {
    question: "Do I get certificates after finishing courses?",
    answer:
      "Yes. Eligible courses include completion certificates that you can share on professional profiles.",
  },
  {
    question: "Can I use Nexus on mobile devices?",
    answer:
      "Yes. Nexus is fully responsive and works smoothly on desktop, tablet, and mobile.",
  },
  {
    question: "Is support available for paid plans?",
    answer:
      "All plans include support, and higher tiers include faster response times and live guidance.",
  },
];

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="bg-neutral-50 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-neutral-900 sm:text-4xl">Frequently Asked Questions</h2>
          <p className="mx-auto mt-3 max-w-2xl text-neutral-600">
            Answers to common questions about courses, pricing, and learning experience.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = index === openIndex;
            return (
              <article key={faq.question} className="rounded-xl border border-neutral-200 bg-white">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="flex w-full items-center justify-between px-5 py-4 text-left"
                >
                  <span className="font-semibold text-neutral-900">{faq.question}</span>
                  <ChevronDown
                    size={18}
                    className={`text-neutral-500 transition-transform ${isOpen ? "rotate-180" : "rotate-0"}`}
                  />
                </button>
                {isOpen && <p className="border-t border-neutral-200 px-5 py-4 text-sm leading-7 text-neutral-700">{faq.answer}</p>}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
