import { motion } from "motion/react";
import { Shield, Award, Zap, Scale } from "lucide-react";

export default function Hero() {
  return (
    <div className="relative min-h-screen md:h-screen w-full flex flex-col bg-primary overflow-hidden">
      {/* Navigation */}
      <nav className="absolute top-0 left-0 w-full flex justify-between items-center px-6 sm:px-10 md:px-16 py-6 sm:py-8 md:py-10 z-50">
        <div className="flex flex-col group cursor-pointer text-white">
          <span className="font-serif text-2xl sm:text-3xl font-bold tracking-tighter uppercase leading-none group-hover:text-accent transition-colors">SOPKO</span>
          <div className="flex items-center gap-1 mt-1">
            <span className="text-[9px] sm:text-[10px] font-bold tracking-[0.35em] sm:tracking-[0.4em] uppercase text-accent leading-none">Legal</span>
            <div className="h-px w-0 group-hover:w-4 bg-accent transition-all duration-500"></div>
          </div>
        </div>
        
        <div className="hidden md:flex items-center gap-8 lg:gap-12">
          {["Pôsobenie", "Náš tím", "Pro bono"].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().replace(" ", "-")}`} 
              className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/70 hover:text-white transition-colors"
            >
              {item}
            </a>
          ))}
          <button className="bg-white/5 backdrop-blur-md text-white text-[10px] px-6 lg:px-8 py-3.5 lg:py-4 uppercase tracking-[0.2em] font-bold hover:bg-accent hover:text-primary transition-all rounded-full border border-white/10">
            Konzultácia
          </button>
        </div>
      </nav>

      <main className="relative flex-1 flex flex-col md:flex-row w-full h-full">
        {/* Left Side: Editorial Content */}
        <div className="w-full md:w-1/2 flex flex-col justify-center px-6 sm:px-10 md:px-8 lg:px-10 xl:px-14 2xl:px-20 pt-28 sm:pt-32 md:pt-14 2xl:pt-0 pb-28 md:pb-24 lg:pb-0 z-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-xl lg:max-w-2xl xl:max-w-3xl 2xl:max-w-4xl"
          >
            <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6 2xl:mb-8">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-accent/30 flex items-center justify-center text-accent shrink-0">
                <Scale size={18} className="sm:w-5 sm:h-5" />
              </div>
              <div>
                <span className="block text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.3em] sm:tracking-[0.4em] text-accent leading-none mb-1">Etablovaná od 1999</span>
                <span className="block text-[11px] sm:text-[12px] font-medium text-white/50 uppercase tracking-[0.2em] leading-none">Advokátska kancelária</span>
              </div>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl md:text-4xl lg:text-5xl xl:text-[5.25rem] min-[1440px]:text-[6.5rem] 2xl:text-[7.8rem] font-medium leading-[0.95] md:leading-[0.9] xl:leading-[0.88] 2xl:leading-[0.85] text-white tracking-tight sm:tracking-tighter mb-6 sm:mb-8 2xl:mb-12">
              <span className="italic text-accent">SOPKO</span> legal <br /> 
              spájame <span className="italic text-accent">právo</span> <br className="hidden sm:inline md:hidden min-[1440px]:inline" /> a <span className="italic text-accent">biznis</span>
            </h1>

            <div className="flex flex-col gap-4 max-w-sm xl:max-w-md 2xl:max-w-lg border-l border-accent/30 pl-5 sm:pl-6 2xl:pl-8">
              <p className="text-white/60 text-xs sm:text-sm 2xl:text-base leading-relaxed font-light tracking-wide uppercase">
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

          <div className="relative h-full hidden md:flex items-center justify-center p-6 md:p-8 lg:p-12 z-10">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.4 }}
              className="w-full max-w-xs lg:max-w-sm aspect-square flex flex-col justify-center items-center text-center p-8 lg:p-10 border border-accent/30 backdrop-blur-sm bg-primary/30 rounded-sm relative"
            >
              <div className="absolute -top-4 -left-4 lg:-top-6 lg:-left-6 w-8 h-8 lg:w-12 lg:h-12 border-t-2 border-l-2 border-accent/50"></div>
              <div className="absolute -bottom-4 -right-4 lg:-bottom-6 lg:-right-6 w-8 h-8 lg:w-12 lg:h-12 border-b-2 border-r-2 border-accent/50"></div>
              
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
              >
                <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full border border-accent/30 flex items-center justify-center text-accent mx-auto mb-5 lg:mb-6">
                  <Shield size={20} className="lg:w-6 lg:h-6" />
                </div>
                
                <span className="text-[9px] lg:text-[10px] font-bold uppercase tracking-[0.3em] lg:tracking-[0.4em] text-accent block mb-2 lg:mb-3">Záruka a bezpečnosť</span>
                <h3 className="font-serif text-2xl lg:text-3xl text-white font-medium mb-5 lg:mb-6 leading-tight">Krytie vašich <br /> záujmov</h3>
                
                <div>
                  <span className="block text-2xl sm:text-3xl lg:text-4xl font-serif text-white mb-1">1 500 000 EUR</span>
                  <p className="text-white/40 text-[8px] lg:text-[9px] uppercase tracking-[0.25em] font-bold">Poistná zmluva kancelárie</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
          
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/40 md:via-transparent to-transparent pointer-events-none"></div>
        </div>
      </main>

      {/* Bottom Bar: Characteristics */}
      <div className="absolute bottom-0 left-0 w-full p-6 sm:p-8 md:p-10 lg:p-14 z-30 pointer-events-none">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8">
          <div className="flex gap-6 sm:gap-10 md:gap-12">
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
                className="flex flex-col gap-0.5 sm:gap-1"
              >
                <span className="text-accent text-lg sm:text-xl font-serif">{item.value}</span>
                <span className="text-white/40 text-[7.5px] sm:text-[8px] uppercase font-bold tracking-[0.15em] sm:tracking-[0.2em]">{item.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
