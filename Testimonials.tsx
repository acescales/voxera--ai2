import { Star } from "lucide-react";
import { Reveal } from "./Reveal";
import t1 from "@/assets/t1.jpg";
import t2 from "@/assets/t2.jpg";
import t3 from "@/assets/t3.jpg";

const testimonials = [
  {
    img: t1,
    name: "Marcus Reeves",
    role: "Owner, Reeves Roofing Co.",
    quote: "We were losing 20+ calls a week after hours. Voxera books them now while we sleep. Paid for itself in week one.",
  },
  {
    img: t2,
    name: "Elena Marín",
    role: "Founder, Luma Med Spa",
    quote: "It actually sounds like a real person. Bookings are up 47% and my front desk finally gets to focus on guests in the building.",
  },
  {
    img: t3,
    name: "Diego Salazar",
    role: "GM, Salazar Auto Repair",
    quote: "Setup took a day. The AI handles intake, quotes appointments, and texts directions. Game changer for a busy shop.",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 md:py-32 border-t border-border/40">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="max-w-2xl mx-auto text-center mb-16">
          <p className="text-sm uppercase tracking-[0.2em] text-primary mb-3">Testimonials</p>
          <h2 className="text-4xl md:text-5xl font-bold">Operators we've helped scale</h2>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 80}>
              <div className="h-full p-7 rounded-2xl bg-gradient-card border border-border/60 hover:border-primary/40 hover:shadow-glow-sm transition-all duration-300">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star key={k} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-foreground/90 leading-relaxed">"{t.quote}"</p>
                <div className="mt-6 flex items-center gap-3">
                  <img src={t.img} alt={t.name} width={48} height={48} loading="lazy" className="w-12 h-12 rounded-full object-cover ring-2 ring-primary/40" />
                  <div>
                    <div className="font-semibold text-sm">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
