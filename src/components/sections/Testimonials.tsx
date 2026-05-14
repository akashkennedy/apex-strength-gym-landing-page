"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Robert Fox",
    role: "Member since 2023",
    content: "Apex has completely changed my perspective on training. The environment is intense but welcoming. The equipment is simply the best in the city.",
    rating: 5,
  },
  {
    name: "Jane Cooper",
    role: "Pro Athlete",
    content: "As a professional athlete, I need a facility that can keep up with my demands. Apex provides the elite tools and coaching I need to stay on top.",
    rating: 5,
  },
  {
    name: "Cody Fisher",
    role: "Executive",
    content: "The 24/7 access and personalized programs make it easy to fit elite training into my busy schedule. Best investment I've made for my health.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="reviews" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">The Community</span>
          <h2 className="text-4xl md:text-6xl font-black italic uppercase">What Our Members Say</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-8 glass flex flex-col relative group hover:bg-white/5 transition-colors"
            >
              <Quote className="absolute top-6 right-8 w-10 h-10 text-primary/10 group-hover:text-primary/20 transition-colors" />
              <div className="flex gap-1 mb-6">
                {[...Array(item.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-lg font-medium leading-relaxed mb-8 italic">
                "{item.content}"
              </p>
              <div className="mt-auto">
                <h4 className="text-xl font-black italic uppercase tracking-tighter">{item.name}</h4>
                <p className="text-sm font-bold uppercase tracking-widest text-foreground/40">{item.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
