import { motion } from "motion/react";
import { Tv, Handshake, Users2, Building } from "lucide-react";

export default function Culture() {
  return (
    <section className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          {/* Partners / Cooperation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="mb-12">
              <span className="text-accent text-[11px] font-bold uppercase tracking-[0.3em] mb-4 block">Externá expertíza</span>
              <h2 className="font-serif text-4xl font-medium mb-6">Sieť spolupracovníkov</h2>
              <p className="text-primary/70 text-sm leading-relaxed mb-8">
                Spolupracujeme s poprednými odborníkmi, aby sme zabezpečili komplexnosť v každom detaile vášho prípadu.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-px bg-primary/5 border border-primary/5 rounded-sm overflow-hidden">
              {[
                "Súdni znalci", "Notári", "Exekútori", "Daňoví poradcovia", 
                "Auditori", "Dražobné spoločnosti", "Expertíza VO", "Realitné kancelárie"
              ].map((partner) => (
                <div key={partner} className="bg-surface p-6 flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                  <span className="text-xs font-semibold uppercase tracking-wider">{partner}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Pro Bono */}
          <motion.div
            id="pro-bono"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col h-full justify-center"
          >
            <div className="bg-white p-12 rounded-sm border border-primary/5 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 text-primary/5">
                <Tv size={120} strokeWidth={1} />
              </div>
              
              <div className="relative z-10">
                <div className="w-12 h-12 bg-accent/10 flex items-center justify-center rounded-full mb-8">
                  <Handshake size={24} className="text-accent" />
                </div>
                
                <h2 className="font-serif text-4xl font-medium mb-6">Pro bono</h2>
                <p className="text-primary/70 leading-relaxed mb-8">
                  Zohľadniac sociálny aspekt advokátskeho povolania je súčasťou našej práce poskytovanie bezplatného právneho poradenstva. 
                  S cieľom naplniť jeho účel sme nadviazali spoluprácu s <span className="text-primary font-bold">Mestskou televíziou Trnava</span>, 
                  v ktorej pravidelne odpovedáme na každodenné problémy obyvateľom trnavského regiónu.
                </p>
                
                <div className="flex items-center gap-4 py-6 border-t border-primary/5">
                  <div className="flex -space-x-3">
                    <div className="w-10 h-10 rounded-full bg-accent border-2 border-white"></div>
                    <div className="w-10 h-10 rounded-full bg-primary border-2 border-white"></div>
                  </div>
                  <span className="text-xs font-bold uppercase tracking-widest opacity-60">Pomáhame regiónu</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Insurance Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-24 p-12 bg-primary text-white flex flex-col md:flex-row items-center justify-between gap-8 rounded-sm relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_-20%,rgba(197,160,89,0.15),transparent)]"></div>
          
          <div className="relative z-10 flex flex-col gap-2">
            <span className="text-accent text-[11px] font-bold uppercase tracking-[0.4em]">Záruka a bezpečnosť</span>
            <h3 className="font-serif text-3xl font-medium tracking-tight">Krytie vašich záujmov</h3>
          </div>
          
          <div className="relative z-10 text-center md:text-right">
            <div className="text-4xl md:text-6xl font-serif text-accent mb-2">1 500 000 EUR</div>
            <p className="text-white/40 text-[10px] uppercase tracking-widest font-bold">Poistná zmluva advokátskej kancelárie</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
