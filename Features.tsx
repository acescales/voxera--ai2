import { PhoneCall, CalendarCheck, Target, MessageSquare, Workflow, Mic } from "lucide-react";
import { Reveal } from "./Reveal";

const features = [
  { icon: PhoneCall, title: "24/7 Call Answering", desc: "Every call answered in under two rings — nights, weekends, holidays. No more lost revenue." },
  { icon: CalendarCheck, title: "Appointment Booking", desc: "Voxera reads your calendar in real time and books jobs directly into your scheduling tool." },
  { icon: Target, title: "Lead Qualification", desc: "Custom qualifying questions filter tire-kickers and route hot leads to your team instantly." },
  { icon: MessageSquare, title: "Instant SMS Follow-Ups", desc: "Auto-sends a personalized text with quote, address, or booking link the moment the call ends." },
  { icon: Workflow, title: "CRM Integrations", desc: "Native connections to HubSpot, Jobber, ServiceTitan, GoHighLevel, Housecall Pro and more." },
  { icon: Mic, title: "Human-Like AI Voice", desc: "Natural conversation, sub-second latency, and a voice trained for your industry's vocabulary." },
];

export function Features() {
  return (
    <section id="features" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="max-w-2xl mx-auto text-center mb-16">
          <p className="text-sm uppercase tracking-[0.2em] text-primary mb-3">Features</p>
          <h2 className="text-4xl md:text-5xl font-bold">Built to capture every opportunity</h2>
          <p className="mt-4 text-muted-foreground text-lg">
            A complete AI front-office stack designed for local service businesses that can't afford to miss a call.
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 60}>
              <div className="group relative h-full p-7 rounded-2xl bg-gradient-card border border-border/60 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-glow-sm overflow-hidden">
                <div aria-hidden className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-primary/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/30 grid place-items-center mb-5 group-hover:bg-primary/20 group-hover:shadow-glow-sm transition-all">
                    <f.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
