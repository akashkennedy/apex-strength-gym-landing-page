"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const transformations = [
  {
    name: "Alex Rivera",
    story: "Lost 20kg and built lean muscle in 6 months.",
    image: "/images/transformation_1.png",
    goal: "Fat Loss & Muscle Gain",
    duration: "24 Weeks",
  },
  {
    name: "Jessica Smith",
    story: "Transformed from weak to lifting 2x bodyweight.",
    image: "/images/transformation_2.png",
    goal: "Strength & Conditioning",
    duration: "18 Weeks",
  },
];

export default function Transformations() {
  return (
    <section className="py-24 bg-muted/10 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">Proven Results</span>
            <h2 className="text-4xl md:text-6xl font-black italic uppercase">Transformation Stories</h2>
          </div>
          <p className="text-foreground/60 max-w-sm font-medium">
            Real people, real sweat, real results. Your journey starts where your excuses end.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {transformations.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="glass overflow-hidden flex flex-col"
            >
              <div className="relative aspect-video">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-40" />
              </div>
              <div className="p-8">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-2xl font-black italic uppercase">{item.name}</h3>
                  <span className="bg-primary text-background text-[10px] font-black px-3 py-1 uppercase tracking-wider">
                    {item.duration}
                  </span>
                </div>
                <p className="text-foreground/80 mb-6 font-medium italic">"{item.story}"</p>
                <div className="pt-6 border-t border-white/10 flex justify-between">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-foreground/40">Goal Achieved</span>
                  <span className="text-xs font-black uppercase tracking-[0.2em] text-primary">{item.goal}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
