import { MapPin, Phone, Mail, Instagram, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer id="kontakt" className="bg-surface pt-24 pb-12 border-t border-primary/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="lg:col-span-2">
            <div className="flex flex-col mb-8">
              <span className="font-serif text-3xl font-bold tracking-tighter uppercase leading-none">SOPKO</span>
              <span className="text-xs font-bold tracking-[0.4em] uppercase text-accent leading-none mt-1">Legal</span>
            </div>
            <p className="max-w-sm text-primary/60 text-sm leading-relaxed mb-8">
              Vnímame veci v súvislostiach. Poskytujeme odborný právny servis postavený na dôvere, diskrétnosti a výsledkoch.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook].map((Icon, i) => (
                <button key={i} className="w-10 h-10 flex items-center justify-center border border-primary/10 rounded-full hover:border-accent hover:text-accent transition-all">
                  <Icon size={18} />
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-widest text-accent mb-6">Navigácia</h4>
            <ul className="flex flex-col gap-4">
              {["Pôsobenie", "Náš tím", "Pro bono", "Blog", "GDPR"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-primary/60 hover:text-primary transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-widest text-accent mb-6">Kontakt</h4>
            <ul className="flex flex-col gap-6">
              <li className="flex gap-4 items-start">
                <MapPin size={18} className="text-accent shrink-0" />
                <span className="text-sm text-primary/60 leading-relaxed">
                  Pekárska 11, <br /> 917 01 Trnava, SR
                </span>
              </li>
              <li className="flex gap-4 items-center">
                <Phone size={18} className="text-accent shrink-0" />
                <span className="text-sm text-primary/60">+421 9xx xxx xxx</span>
              </li>
              <li className="flex gap-4 items-center">
                <Mail size={18} className="text-accent shrink-0" />
                <span className="text-sm text-primary/60">info@sopkolegal.sk</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-primary/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] uppercase font-bold tracking-widest text-primary/30">
            © {new Date().getFullYear()} SOPKO legal. Všetky práva vyhradené.
          </p>
          <div className="flex gap-8 text-[10px] uppercase font-bold tracking-widest text-primary/30">
            <a href="#" className="hover:text-primary transition-colors">Cookies</a>
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
