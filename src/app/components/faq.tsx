"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import React from "react";
import { SplitText } from "../../../components/animations/SplitText";

// Edit these per business (delivery areas, payment methods, return policy).
const FAQS = [
  {
    question: "How do I place an order?",
    answer:
      "Browse the collection, choose your style, length, and texture, then add it to your cart and check out. You'll get an order confirmation right away, and we'll follow up on WhatsApp to confirm the details.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "You can pay by bank transfer or card at checkout. Once your payment is confirmed, we start preparing your order straight away.",
  },
  {
    question: "How long does delivery take?",
    answer:
      "We deliver worldwide. Delivery time and cost depend on your location, and you'll see both before you pay. Orders are dispatched shortly after payment is confirmed.",
  },
  {
    question: "Can I track my order?",
    answer:
      "Yes. We update you at every step, from payment confirmed to dispatched to delivered, so you always know where your order is without having to ask.",
  },
  {
    question: "Can I see the length, texture, and price before I buy?",
    answer:
      "Yes. Every product shows clear photos, the available lengths and textures, and the price, so you can choose with confidence. If you still have a question, tap the WhatsApp button and we'll answer quickly.",
  },
  {
    question: "Do you accept returns or exchanges?",
    answer:
      "Yes. Unused, unaltered items in their original condition can be returned or exchanged within the return window. Message us on WhatsApp and we'll sort it out with you.",
  },
];

const FAQ = () => {
  return (
    <section className="w-full px-5 md:px-8 py-16 md:py-24 lg:py-28 bg-white">
      <div className="flex flex-col items-center gap-4 md:gap-5 justify-center w-full">
        {/* Desktop heading */}
          <SplitText
          text="You got questions? We've got answers"
          tag="h2"
          className="hidden md:block text-[1.75rem] md:text-[2.5rem] lg:text-[3rem] text-center text-black overflow-hidden max-w-[400px] font-medium tracking-tight"
          duration={1}
          ease="power3.out"
          splitType="chars"
          threshold={0.1}
          rootMargin="-100px"
          stagger={0.025}
        />

        {/* Mobile heading */}
        <div className="block md:hidden leading-[1.15] text-center">
          <SplitText
            text="Questions?"
            tag="h2"
            className="text-[1.75rem] text-black overflow-hidden w-full font-medium tracking-tight"
            duration={1}
            ease="power3.out"
            splitType="chars"
            threshold={0.1}
            rootMargin="-100px"
            stagger={0.025}
          />
          <SplitText
            text="We've Got Answers"
            tag="h2"
            className="text-[1.75rem] text-black overflow-hidden w-full font-medium tracking-tight"
            duration={1}
            ease="power3.out"
            splitType="chars"
            threshold={0.1}
            rootMargin="-100px"
            stagger={0.025}
          />
        </div>
      </div>

      <div className="w-full mx-auto mt-10 sm:mt-12 md:mt-14 max-w-[720px]">
        <Accordion type="single" collapsible className="w-full space-y-3">
          {FAQS.map((faq, index) => (
            <AccordionItem
              key={faq.question}
              value={`item-${index + 1}`}
              className="border border-black/10 rounded-2xl px-5 md:px-6 data-[state=open]:border-pink-500/40 data-[state=open]:bg-pink-50/30 transition-colors"
            >
              <AccordionTrigger className="text-left text-[0.95rem] sm:text-[1rem] md:text-[1.05rem] text-black hover:text-pink-600 transition-colors font-medium py-5">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-black/70 text-[0.875rem] sm:text-[0.9rem] leading-relaxed pb-5">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQ;