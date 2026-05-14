"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const images = [
  { src: "/images/facility_weights.png", title: "Strength Zone", size: "col-span-2 row-span-2" },
  { src: "/images/facility_cardio.png", title: "Endurance Area", size: "col-span-1 row-span-1" },
  { src: "/images/facility_lounge.png", title: "Recovery Lounge", size: "col-span-1 row-span-1" },
  { src: "/images/hero_bg.png", title: "Performance Lab", size: "col-span-2 row-span-1" },
];

export default function Showcase() {
  return (
    <section className="py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">The Facility</span>
            <h2 className="text-4xl md:text-6xl font-black italic uppercase">The Apex Experience</h2>
          </div>
          <div className="text-foreground/60 max-w-sm font-medium">
            Step into a world-class environment designed specifically for performance and results.
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:h-[800px]">
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`relative overflow-hidden group ${image.size}`}
            >
              <Image
                src={image.src}
                alt={image.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                <h3 className="text-2xl font-black italic tracking-tighter uppercase">{image.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
