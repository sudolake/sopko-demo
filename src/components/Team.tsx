import { motion } from "motion/react";
import { Mail, Linkedin } from "lucide-react";

const team = [
  {
    name: "JUDr. Peter Sopko, LL.M.",
    role: "Partner",
    languages: "slovenský a anglický jazyk",
    image: "https://i.ibb.co/cS8rKrL9/image.png"
  },
  {
    name: "JUDr. Hana Sopko, LL.M., RSc.",
    role: "Partner",
    languages: "slovenský, nemecký a anglický jazyk",
    image: "https://i.ibb.co/Y48Dbf0x/image.png"
  }
];

export default function Team() {
  return (
    <section id="náš-tím" className="py-24 bg-primary text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <span className="text-accent text-[11px] font-bold uppercase tracking-[0.3em] mb-4 block">Personalizovaný prístup</span>
            <h2 className="font-serif text-4xl md:text-5xl font-medium">Náš tím</h2>
          </div>
          <p className="max-w-md text-white/60 text-sm leading-relaxed">
            Náš tím tvoria experti s medzinárodným vzdelaním a dlhoročnou praxou v slovenskom i európskom práve.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="flex flex-col lg:flex-row gap-8 items-start group"
            >
              <div className="w-full lg:w-64 aspect-[4/5] bg-white/5 overflow-hidden rounded-sm relative">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-full object-cover transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              <div className="flex-1 py-4">
                <span className="text-accent text-[10px] font-bold uppercase tracking-widest mb-2 block">{member.role}</span>
                <h3 className="font-serif text-2xl font-semibold mb-4">{member.name}</h3>
                <p className="text-white/60 text-sm mb-8 leading-relaxed">
                  Poskytuje právne služby v nasledujúcich jazykoch: <br />
                  <span className="text-white italic">{member.languages}</span>
                </p>
                
                <div className="flex gap-4">
                  <button className="p-3 border border-white/10 hover:border-accent hover:text-accent transition-all">
                    <Mail size={18} />
                  </button>
                  <button className="p-3 border border-white/10 hover:border-accent hover:text-accent transition-all">
                    <Linkedin size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
