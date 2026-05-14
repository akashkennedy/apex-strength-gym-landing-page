import Link from "next/link";
import { Camera, MessageCircle, X, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-background border-t border-white/5 py-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="text-xl font-black tracking-tighter flex items-center gap-2 mb-6">
              <span className="text-primary italic">APEX</span>
              <span>STRENGTH CLUB</span>
            </Link>
            <p className="text-foreground/40 text-sm leading-relaxed mb-6 font-medium">
              Elite performance gym dedicated to strength, longevity, and high-performance living.
            </p>
            <div className="flex gap-4">
              <Camera className="w-5 h-5 text-foreground/60 hover:text-primary cursor-pointer" />
              <MessageCircle className="w-5 h-5 text-foreground/60 hover:text-primary cursor-pointer" />
              <X className="w-5 h-5 text-foreground/60 hover:text-primary cursor-pointer" />
            </div>
          </div>

          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.3em] mb-6 text-primary">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link href="#home" className="text-sm font-bold uppercase text-foreground/60 hover:text-primary">Home</Link></li>
              <li><Link href="#programs" className="text-sm font-bold uppercase text-foreground/60 hover:text-primary">Programs</Link></li>
              <li><Link href="#pricing" className="text-sm font-bold uppercase text-foreground/60 hover:text-primary">Pricing</Link></li>
              <li><Link href="#trainers" className="text-sm font-bold uppercase text-foreground/60 hover:text-primary">Trainers</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.3em] mb-6 text-primary">Contact</h4>
            <ul className="space-y-4 text-sm font-bold text-foreground/60">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span>123 Elite Street, Performance District<br />Mumbai, Maharashtra 400001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span>hello@apexstrength.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.3em] mb-6 text-primary">Gym Hours</h4>
            <ul className="space-y-4 text-sm font-bold text-foreground/60">
              <li className="flex justify-between uppercase">
                <span>Mon - Fri</span>
                <span className="text-primary">24 Hours</span>
              </li>
              <li className="flex justify-between uppercase">
                <span>Sat - Sun</span>
                <span className="text-primary">24 Hours</span>
              </li>
              <li className="pt-4 text-[10px] text-foreground/40 italic">
                *Reception available 06:00 - 22:00
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] font-bold uppercase tracking-widest text-foreground/20">
            © 2026 APEX STRENGTH CLUB. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8 text-[10px] font-bold uppercase tracking-widest text-foreground/20">
            <Link href="#" className="hover:text-primary">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
