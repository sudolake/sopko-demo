import { motion } from "motion/react";
import { Shield, Award, Zap, Scale } from "lucide-react";

export default function Hero() {
  return (
    <div className="relative h-screen w-full flex flex-col bg-primary overflow-hidden">
      {/* Navigation */}
      <nav className="absolute top-0 left-0 w-full flex justify-between items-center px-6 md:px-16 py-10 z-50">
        <div className="flex flex-col group cursor-pointer text-white">
          <span className="font-serif text-3xl font-bold tracking-tighter uppercase leading-none group-hover:text-accent transition-colors">SOPKO</span>
          <div className="flex items-center gap-1 mt-1">
            <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-accent leading-none">Legal</span>
            <div className="h-px w-0 group-hover:w-4 bg-accent transition-all duration-500"></div>
          </div>
        </div>
        
        <div className="hidden md:flex items-center gap-12">
          {["Pôsobenie", "Náš tím", "Pro bono"].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().replace(" ", "-")}`} 
              className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/70 hover:text-white transition-colors"
            >
              {item}
            </a>
          ))}
          <button className="bg-white/5 backdrop-blur-md text-white text-[10px] px-8 py-4 uppercase tracking-[0.2em] font-bold hover:bg-accent hover:text-primary transition-all rounded-full border border-white/10">
            Konzultácia
          </button>
        </div>
      </nav>

      <main className="relative flex-1 flex flex-col md:flex-row w-full h-full">
        {/* Left Side: Editorial Content */}
        <div className="w-full md:w-1/2 flex flex-col justify-center px-6 md:px-20 pt-32 md:pt-0 z-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-full border border-accent/30 flex items-center justify-center text-accent">
                <Scale size={20} />
              </div>
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-[0.4em] text-accent leading-none mb-1">Etablovaná od 1999</span>
                <span className="block text-[12px] font-medium text-white/50 uppercase tracking-[0.2em] leading-none">Advokátska kancelária</span>
              </div>
            </div>

            <h1 className="font-serif text-5xl md:text-[7.5rem] font-medium leading-[0.85] text-white tracking-tighter mb-12">
              <span className="italic text-accent">SOPKO</span> legal <br /> 
              spájame <span className="italic text-accent">právo</span> <br className="md:hidden" /> a <span className="italic text-accent">biznis</span>
            </h1>

            <div className="flex flex-col gap-6 max-w-sm border-l border-accent/30 pl-8">
              <p className="text-white/60 text-sm leading-relaxed font-light tracking-wide uppercase">
                Prémiový právny servis nadväzujúci na viac ako 25-ročnú tradíciu v slovenskom i medzinárodnom prostredí.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Right Side: Atmospheric Visual */}
        <div className="absolute md:relative w-full md:w-1/2 h-full top-0 left-0 bg-primary/20">
          <div className="absolute inset-0 z-0 overflow-hidden">
            <motion.div 
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 2 }}
              className="w-full h-full"
            >
              <img 
                src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=2670&auto=format&fit=crop" 
                alt="Law firm atmosphere" 
                className="w-full h-full object-cover brightness-[0.4]"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>

          <div className="relative h-full hidden md:flex items-center justify-center p-6 md:p-12 z-10">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.4 }}
              className="w-full max-w-sm aspect-square flex flex-col justify-center items-center text-center p-12 border border-accent/30 backdrop-blur-sm bg-primary/20 rounded-sm relative"
            >
              <div className="absolute -top-6 -left-6 w-12 h-12 border-t-2 border-l-2 border-accent/50"></div>
              <div className="absolute -bottom-6 -right-6 w-12 h-12 border-b-2 border-r-2 border-accent/50"></div>
              
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
              >
                <div className="w-12 h-12 rounded-full border border-accent/30 flex items-center justify-center text-accent mx-auto mb-8">
                  <Shield size={24} />
                </div>
                
                <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-accent block mb-4">Záruka a bezpečnosť</span>
                <h3 className="font-serif text-3xl text-white font-medium mb-8">Krytie vašich <br /> záujmov</h3>
                
                <div className="mb-4">
                  <span className="block text-4xl md:text-5xl font-serif text-white mb-2">1 500 000 EUR</span>
                  <p className="text-white/40 text-[9px] uppercase tracking-[0.3em] font-bold">Poistná zmluva kancelárie</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
          
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/40 md:via-transparent to-transparent pointer-events-none"></div>
        </div>
      </main>

      {/* Bottom Bar: Characteristics */}
      <div className="absolute bottom-0 left-0 w-full p-6 md:p-16 z-30 pointer-events-none">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8">
          <div className="flex gap-12">
            {[
              { icon: Shield, label: "Diskrétnosť", value: "100%" },
              { icon: Award, label: "Poistenie", value: "1.5M EUR" },
              { icon: Zap, label: "Tradícia", value: "25+ ROKOV" }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 + (idx * 0.1) }}
                className="flex flex-col gap-1"
              >
                <span className="text-accent text-xl font-serif">{item.value}</span>
                <span className="text-white/40 text-[8px] uppercase font-bold tracking-[0.2em]">{item.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
