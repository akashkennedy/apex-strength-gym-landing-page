"use client";

import { motion } from "framer-motion";
import { Dumbbell, Users, Target, Apple } from "lucide-react";

const features = [
  {
    title: "Elite Equipment",
    description: "Top-tier machines and performance tools designed for serious athletes.",
    icon: Dumbbell,
  },
  {
    title: "Expert Coaches",
    description: "Certified professionals with decades of combined experience in strength and conditioning.",
    icon: Users,
  },
  {
    title: "Personalized Programs",
    description: "Custom fitness journeys tailored to your specific goals and biology.",
    icon: Target,
  },
  {
    title: "Nutrition Support",
    description: "Complete transformation support including meal plans and supplementation advice.",
    icon: Apple,
  },
];

export default function Features() {
  return (
    <section id="programs" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">Our Advantage</span>
          <h2 className="text-4xl md:text-6xl font-black italic">WHY APEX STRENGTH?</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -10 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass p-8 group cursor-pointer transition-all hover:bg-primary/5"
            >
              <div className="mb-6 inline-block p-4 bg-primary/10 rounded-full group-hover:bg-primary group-hover:text-background transition-colors duration-300">
                <feature.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-4 group-hover:text-primary transition-colors italic uppercase">
                {feature.title}
              </h3>
              <p className="text-foreground/60 leading-relaxed font-medium">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
