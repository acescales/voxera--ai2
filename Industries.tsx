import { Home, Wrench, Wind, Droplets, Sparkles, Building2 } from "lucide-react";
import { Reveal } from "./Reveal";

const industries = [
  { icon: Home, name: "Roofing", note: "Storm season ready" },
  { icon: Wrench, name: "Auto Repair", note: "Shop intake on autopilot" },
  { icon: Wind, name: "HVAC", note: "Emergency dispatch flows" },
  { icon: Droplets, name: "Plumbing", note: "After-hours capture" },
  { icon: Sparkles, name: "Med Spas", note: "Concierge booking" },
  { icon: Building2, name: "Real Estate", note: "Showings & inquiries" },
];

export function Industries() {
  return (
    <section id="industries" className="relative py-24 md:py-32 border-t border-border/40">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="max-w-2xl mx-auto text-center mb-16">
          <p className="text-sm uppercase tracking-[0.2em] text-primary mb-3">Industries</p>
          <h2 className="text-4xl md:text-5xl font-bold">Trained on the language of your trade</h2>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {industries.map((it, i) => (
            <Reveal key={it.name} delay={i * 50}>
              <div className="group relative p-6 rounded-2xl bg-gradient-card border border-border/60 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-glow-sm text-center">
                <div className="mx-auto w-12 h-12 rounded-xl bg-primary/10 border border-primary/30 grid place-items-center group-hover:bg-primary/20 transition-colors">
                  <it.icon className="w-5 h-5 text-primary" />
                </div>
                <div className="mt-4 font-semibold">{it.name}</div>
                <div className="text-xs text-muted-foreground mt-1">{it.note}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
