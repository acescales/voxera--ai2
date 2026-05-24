import { Phone, Calendar } from "lucide-react";
import { Reveal } from "./Reveal";

export function CTA() {
  return (
    <section id="cta" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-gradient-card p-12 md:p-20 text-center shadow-card">
            <div aria-hidden className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-primary/25 blur-[120px] animate-pulse-glow" />
            <div aria-hidden className="absolute inset-0 grid-bg opacity-30 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />

            <div className="relative">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-xs text-muted-foreground mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                Limited onboarding slots this month
              </span>
              <h2 className="text-4xl md:text-6xl font-bold leading-tight">
                Your AI Receptionist Is <span className="text-gradient">Ready 24/7</span>
              </h2>
              <p className="mt-5 text-lg text-muted-foreground max-w-2xl mx-auto">
                Every missed call is a competitor's customer. Get Voxera live in 24 hours
                and start booking more jobs tonight.
              </p>

              <div className="mt-9 flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href="tel:+12295793592"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-gradient-primary text-primary-foreground font-medium shadow-glow hover:-translate-y-0.5 transition-all"
                >
                  <Phone className="w-4 h-4" /> Call Demo Agent
                </a>
                <a
                  href="mailto:hello@voxera.ai"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl glass hover:bg-secondary/70 transition-all"
                >
                  <Calendar className="w-4 h-4 text-primary" /> Book a Free Consultation
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
