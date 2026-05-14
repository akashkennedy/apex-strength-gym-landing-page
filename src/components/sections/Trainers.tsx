"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Camera, X } from "lucide-react";

const trainers = [
  {
    name: "Marcus Thorne",
    role: "Strength & Conditioning",
    image: "/images/trainer_1.png",
    experience: "12+ Years",
  },
  {
    name: "Sarah Jenkins",
    role: "CrossFit & HIIT Expert",
    image: "/images/trainer_2.png",
    experience: "8+ Years",
  },
  {
    name: "David Chen",
    role: "Nutrition & Performance",
    image: "/images/trainer_3.png",
    experience: "10+ Years",
  },
];

export default function Trainers() {
  return (
    <section id="trainers" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">The Elite</span>
          <h2 className="text-4xl md:text-6xl font-black italic mb-4 uppercase">Meet Your Coaches</h2>
          <p className="text-foreground/60 max-w-2xl mx-auto font-medium">
            World-class professionals dedicated to unlocking your maximum potential.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {trainers.map((trainer, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative"
            >
              <div className="relative aspect-[3/4] overflow-hidden mb-6">
                <Image
                  src={trainer.image}
                  alt={trainer.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                  <div>
                    <div className="text-primary font-bold text-xs uppercase tracking-widest mb-1">{trainer.experience} Exp</div>
                    <h3 className="text-2xl font-black italic uppercase tracking-tighter">{trainer.name}</h3>
                  </div>
                  <div className="flex gap-2">
                    <Camera className="w-5 h-5 cursor-pointer hover:text-primary" />
                    <X className="w-5 h-5 cursor-pointer hover:text-primary" />
                  </div>
                </div>
              </div>
              <p className="text-foreground/40 font-bold uppercase tracking-[0.2em] text-xs">
                {trainer.role}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
