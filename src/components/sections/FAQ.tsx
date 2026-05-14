"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";

const faqs = [
  {
    question: "Do you offer trial sessions?",
    answer: "Yes! We offer a 3-day free trial for all new potential members to experience the Apex environment and equipment.",
  },
  {
    question: "Is personal training included?",
    answer: "Personal training is included in our Elite membership. For Essential and Pro members, PT sessions can be booked separately.",
  },
  {
    question: "Are beginners welcome?",
    answer: "Absolutely. While we are a performance-focused gym, we welcome all levels. Our expert coaches will ensure you learn proper form from day one.",
  },
  {
    question: "What are gym timings?",
    answer: "We are open 24/7 for all members. Reception and coaching hours are from 6:00 AM to 10:00 PM daily.",
  },
  {
    question: "Do you offer diet plans?",
    answer: "Nutrition support is included in our Pro and Elite memberships. We provide comprehensive meal planning and supplementation advice.",
  },
];

export default function FAQ() {
  return (
    <section className="py-24 bg-muted/5">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="text-center mb-16">
          <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">Information</span>
          <h2 className="text-4xl md:text-6xl font-black italic uppercase">Common Questions</h2>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <Accordion className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-white/10 px-4">
                <AccordionTrigger className="text-lg font-bold uppercase tracking-widest hover:text-primary transition-colors text-left py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-foreground/60 font-medium leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
