"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Image from "next/image";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero_bg.png"
          alt="Elite Gym Interior"
          fill
          className="object-cover brightness-50"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-transparent to-background" />
      </div>

      <div className="container relative z-10 px-6 text-center max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="text-primary font-bold uppercase tracking-[0.3em] mb-4 block">
            Train with the elite
          </span>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-8 leading-[0.9] tracking-tighter italic">
            BUILD YOUR <br />
            <span className="text-primary">STRONGEST</span> SELF
          </h1>
          <p className="text-lg md:text-xl text-foreground/80 mb-10 max-w-2xl mx-auto font-medium">
            Premium coaching, elite equipment, and world-class training designed to push your limits. No excuses, just results.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="w-full sm:w-auto h-14 px-10 text-base font-bold uppercase tracking-widest bg-primary text-background hover:bg-primary/90 rounded-none transition-transform hover:scale-105">
              Start Free Trial
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-10 text-base font-bold uppercase tracking-widest border-2 hover:bg-primary hover:text-background rounded-none transition-transform hover:scale-105">
              Explore Programs
            </Button>
          </div>
        </motion.div>

        {/* Stats badges */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-20 flex flex-wrap justify-center gap-8 md:gap-16 grayscale opacity-60"
        >
          <div className="text-center">
            <div className="text-2xl font-bold">2500+</div>
            <div className="text-[10px] uppercase tracking-widest font-bold">Members</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">12+</div>
            <div className="text-[10px] uppercase tracking-widest font-bold">Elite Trainers</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">4.9★</div>
            <div className="text-[10px] uppercase tracking-widest font-bold">Rating</div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
      >
        <ChevronDown className="text-primary w-8 h-8" />
      </motion.div>
    </section>
  );
}
