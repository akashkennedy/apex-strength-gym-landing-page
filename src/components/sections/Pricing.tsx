"use client";

import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { motion } from "framer-motion";

const plans = [
  {
    name: "Essential",
    price: "1999",
    features: ["24/7 Gym Access", "Standard Equipment", "Locker Access", "Free Wi-Fi"],
    highlight: false,
  },
  {
    name: "Pro",
    price: "3499",
    features: ["All Essential Features", "Elite Coaching Support", "Group Classes", "Performance Tracking", "Nutrition Guide"],
    highlight: true,
  },
  {
    name: "Elite",
    price: "5999",
    features: ["All Pro Features", "1-on-1 Personal Training", "Massage & Recovery", "Priority Support", "Apex Apparel Kit"],
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-muted/20">
      <div className="container mx-auto px-6 text-center">
        <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">Membership</span>
        <h2 className="text-4xl md:text-6xl font-black italic mb-16 uppercase">Investment In Yourself</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`p-8 glass flex flex-col items-center relative transition-transform hover:scale-[1.02] ${
                plan.highlight ? "border-primary border-2 shadow-[0_0_40px_rgba(204,255,0,0.1)]" : ""
              }`}
            >
              {plan.highlight && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-background text-[10px] font-black uppercase tracking-[0.3em] px-6 py-2">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-black mb-2 italic uppercase">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-4xl font-black italic">₹{plan.price}</span>
                <span className="text-foreground/40 text-sm font-bold uppercase">/ Month</span>
              </div>

              <div className="w-full space-y-4 mb-10 text-left">
                {plan.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-primary shrink-0" />
                    <span className="text-sm font-medium text-foreground/80">{feature}</span>
                  </div>
                ))}
              </div>

              <Button
                className={`w-full h-14 rounded-none font-black uppercase tracking-widest transition-all ${
                  plan.highlight ? "bg-primary text-background hover:bg-primary/90" : "bg-white/10 hover:bg-primary text-white hover:text-background"
                }`}
              >
                Join Now
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
