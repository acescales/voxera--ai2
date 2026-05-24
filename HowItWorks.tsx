import { PhoneIncoming, Bot, TrendingUp } from "lucide-react";
import { Reveal } from "./Reveal";

const steps = [
  { icon: PhoneIncoming, title: "Business Calls Your AI Number", desc: "Forward your existing line or use a new Voxera number. Calls reach your AI instantly." },
  { icon: Bot, title: "AI Answers & Handles Customers", desc: "Voxera greets the caller, answers questions, qualifies the lead, and books the job." },
  { icon: TrendingUp, title: "You Get More Booked Jobs", desc: "Appointments land in your CRM with full transcripts, recordings, and SMS follow-ups sent." },
];

export function HowItWorks() {
  return (
    <section id="how" className="relative py-24 md:py-32 border-t border-border/40">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="max-w-2xl mx-auto text-center mb-16">
          <p className="text-sm uppercase tracking-[0.2em] text-primary mb-3">How it Works</p>
          <h2 className="text-4xl md:text-5xl font-bold">Live in 24 hours. No tech team required.</h2>
        </Reveal>

        <div className="relative">
          <div aria-hidden className="hidden md:block absolute top-12 left-[15%] right-[15%] h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 100}>
                <div className="relative text-center">
                  <div className="relative mx-auto w-24 h-24 rounded-2xl bg-gradient-card border border-primary/40 grid place-items-center shadow-glow-sm">
                    <s.icon className="w-9 h-9 text-primary" />
                    <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-gradient-primary text-primary-foreground text-xs font-bold grid place-items-center shadow-glow-sm">
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-semibold">{s.title}</h3>
                  <p className="mt-2 text-muted-foreground max-w-xs mx-auto">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
