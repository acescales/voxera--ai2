import { Phone, Calendar, ShieldCheck, Sparkles, Zap, Clock } from "lucide-react";
import heroImg from "@/assets/hero-ai.jpg";

export function Hero() {
  return (
    <section id="top" className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute inset-0 grid-bg opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div aria-hidden className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-primary/20 blur-[120px] animate-pulse-glow" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-12 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-xs text-muted-foreground mb-6 animate-fade-up">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              <span>AI Receptionist • Trained for local service businesses</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight">
              Never Miss Another
              <span className="block text-gradient">Customer Call</span>
            </h1>

            <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Voxera AI provides 24/7 AI receptionists that answer calls, book appointments,
              qualify leads, and handle customer questions — automatically.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <a
                href="tel:+12295793592"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-primary text-primary-foreground font-medium shadow-glow hover:shadow-glow hover:-translate-y-0.5 transition-all"
              >
                <Phone className="w-4 h-4" /> Call Demo Agent
              </a>
              <a
                href="#cta"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl glass hover:bg-secondary/80 transition-all"
              >
                <Calendar className="w-4 h-4 text-primary" /> Book a Call
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-3 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-primary" /> SOC 2 Aligned</span>
              <span className="inline-flex items-center gap-1.5"><Zap className="w-4 h-4 text-primary" /> Setup in 24 hours</span>
              <span className="inline-flex items-center gap-1.5"><Clock className="w-4 h-4 text-primary" /> 24/7 Availability</span>
              <span className="inline-flex items-center gap-1.5"><Sparkles className="w-4 h-4 text-primary" /> 1,200+ businesses</span>
            </div>
          </div>

          <div className="relative animate-float">
            <div aria-hidden className="absolute -inset-10 bg-primary/30 blur-3xl rounded-full opacity-60" />
            <div className="relative glass rounded-3xl p-3 shadow-card">
              <img
                src={heroImg}
                alt="Voxera AI receptionist on a smartphone with voice waveform visualization"
                width={1280}
                height={1280}
                className="rounded-2xl w-full h-auto"
              />
              <div className="absolute -bottom-4 -left-4 glass rounded-xl px-4 py-3 shadow-glow-sm">
                <div className="flex items-center gap-2 text-xs">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  <span className="text-muted-foreground">Live call •</span>
                  <span className="font-medium">Booking appointment</span>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 glass rounded-xl px-4 py-3 shadow-glow-sm">
                <div className="text-xs text-muted-foreground">Today</div>
                <div className="text-sm font-semibold"><span className="text-primary">+38</span> jobs booked</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
