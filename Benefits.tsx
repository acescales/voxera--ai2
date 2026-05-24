import { Check } from "lucide-react";
import { Reveal } from "./Reveal";

const benefits = [
  { t: "Never miss leads again", d: "Capture every after-hours, weekend, and overflow call automatically." },
  { t: "Save time on phone calls", d: "Free your team from repetitive intake and scheduling work." },
  { t: "Increase booked appointments", d: "Customers booked on the spot — typical 30–60% lift in jobs." },
  { t: "Operates 24/7", d: "Your front desk never sleeps, takes breaks, or calls in sick." },
  { t: "Reduces overhead costs", d: "Replace expensive answering services and part-time receptionists." },
  { t: "Fast setup", d: "Onboarded, trained on your business, and live within 24 hours." },
];

export function Benefits() {
  return (
    <section className="relative py-24 md:py-32 border-t border-border/40">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="max-w-2xl mx-auto text-center mb-16">
          <p className="text-sm uppercase tracking-[0.2em] text-primary mb-3">Why Voxera</p>
          <h2 className="text-4xl md:text-5xl font-bold">Why Businesses Choose Voxera AI</h2>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-x-10 gap-y-6 max-w-5xl mx-auto">
          {benefits.map((b, i) => (
            <Reveal key={b.t} delay={i * 60}>
              <div className="flex gap-4 p-5 rounded-xl hover:bg-secondary/40 transition-colors">
                <div className="shrink-0 w-9 h-9 rounded-lg bg-primary/15 border border-primary/40 grid place-items-center shadow-glow-sm">
                  <Check className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">{b.t}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{b.d}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
