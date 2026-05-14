"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Image from "next/image";

export default function FinalCTA() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/facility_weights.png"
          alt="Gym Background"
          fill
          className="object-cover brightness-[0.2]"
        />
        <div className="absolute inset-0 bg-primary/5 mix-blend-overlay" />
      </div>

      <div className="container relative z-10 px-6 mx-auto text-center max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-black italic mb-8 leading-[0.9] uppercase tracking-tighter">
            YOUR <span className="text-primary">STRONGEST</span> VERSION STARTS TODAY
          </h2>
          <p className="text-xl md:text-2xl text-foreground/80 mb-12 max-w-2xl mx-auto font-medium">
            Take the first step toward real transformation. Join the elite community at Apex Strength Club.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="w-full sm:w-auto h-16 px-12 text-lg font-black uppercase tracking-[0.2em] bg-primary text-background hover:bg-primary/90 rounded-none transition-transform hover:scale-105">
              Start Free Trial
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto h-16 px-12 text-lg font-black uppercase tracking-[0.2em] border-2 hover:bg-white hover:text-background rounded-none transition-transform hover:scale-105">
              Visit Gym
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
