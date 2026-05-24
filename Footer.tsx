import { Twitter, Linkedin, Youtube, Mail, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative border-t border-border/50 pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <span className="grid place-items-center w-9 h-9 rounded-lg bg-gradient-primary shadow-glow-sm">
                <span className="font-display font-bold text-primary-foreground">V</span>
              </span>
              <span className="font-display font-semibold text-lg">Voxera<span className="text-primary"> AI</span></span>
            </div>
            <p className="mt-4 text-sm text-muted-foreground max-w-sm">
              The 24/7 AI receptionist for local service businesses. Answer every call.
              Book every job. Grow without hiring.
            </p>
            <div className="mt-6 flex gap-3">
              {[Twitter, Linkedin, Youtube].map((Icon, i) => (
                <a key={i} href="#" aria-label="social" className="w-9 h-9 grid place-items-center rounded-lg glass hover:border-primary/50 hover:text-primary transition-colors">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#features" className="hover:text-foreground">Features</a></li>
              <li><a href="#how" className="hover:text-foreground">How it Works</a></li>
              <li><a href="#industries" className="hover:text-foreground">Industries</a></li>
              <li><a href="#testimonials" className="hover:text-foreground">Testimonials</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-primary" /> (229) 579-3592</li>
              <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-primary" /> hello@voxera.ai</li>
              <li>Austin, TX</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border/40 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <div>© {new Date().getFullYear()} Voxera AI. All rights reserved.</div>
          <div className="flex gap-5">
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="#" className="hover:text-foreground">Terms</a>
            <a href="#" className="hover:text-foreground">Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
