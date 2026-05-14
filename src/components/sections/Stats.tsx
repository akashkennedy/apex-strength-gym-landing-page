"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "2500+", label: "Active Members" },
  { value: "4.9★", label: "Client Rating" },
  { value: "12+", label: "Elite Coaches" },
  { value: "24/7", label: "Gym Access" },
];

export default function Stats() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <div className="text-4xl md:text-6xl font-black text-primary mb-2 group-hover:scale-110 transition-transform duration-300">
                {stat.value}
              </div>
              <div className="text-sm md:text-base font-bold uppercase tracking-[0.2em] text-foreground/60">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
