import { motion } from "motion/react";
import { 
  Building2, 
  Scale, 
  Stethoscope, 
  Briefcase, 
  Users, 
  Heart, 
  Gavel, 
  Hammer,
  ArrowRight
} from "lucide-react";

const areas = [
  {
    id: "due-diligence",
    title: "Due dilligence",
    description: "Zabezpečenie hĺbkového právneho auditu spoločností, zostavenie zoznamu odporúčaní...",
    icon: Building2,
  },
  {
    id: "konkurzne-pravo",
    title: "Konkurzné právo",
    description: "Vyhodnocovanie úpadku dlžníka, odporučenie vhodnej stratégie, príprava veriteľského i dlžníckeho návrhu na vyhlásenie konkurzu...",
    icon: Scale,
  },
  {
    id: "medicinske-pravo",
    title: "Medicínske právo",
    description: "Komplexné vyhodnocovanie medicínskych pochybení pri poskytovaní zdravotnej starostlivosti...",
    icon: Stethoscope,
  },
  {
    id: "obchodne-pravo",
    title: "Obchodné právo",
    description: "Zakladanie obchodných spoločností a družstiev, vrátane získania potrebných licencií, súhlasov...",
    icon: Briefcase,
  },
  {
    id: "obcianske-pravo",
    title: "Občianske právo",
    description: "Príprava a pripomienkovanie zmlúv v oblasti občianskeho práva, ochrana osobnosti a ochrana dobrého mena...",
    icon: Users,
  },
  {
    id: "rodinne-pravo",
    title: "Rodinné právo",
    description: "Rozvod manželstva, určenie, zvýšenie a zníženie výživného, úprava styku s maloletým dieťaťom...",
    icon: Heart,
  },
  {
    id: "sporova-agenda",
    title: "Sporová agenda",
    description: "Analýza a tvorba sporovej stratégie, vyhodnocovanie majetkových pomerov dlžníka...",
    icon: Gavel,
  },
  {
    id: "stavebnictvo",
    title: "Stavebníctvo",
    description: "Vypracovanie a pripomienkovanie kúpnych zmlúv, zmlúv o dielo, nájomných a iných zmlúv...",
    icon: Hammer,
  }
];

export default function PracticeAreas() {
  return (
    <section id="oblasti-posobenia" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="mb-16">
        <h2 className="font-serif text-4xl md:text-5xl font-medium mb-4">Oblasti pôsobenia</h2>
        <div className="h-px w-24 bg-accent"></div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {areas.map((area, index) => (
          <motion.div
            key={area.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group p-8 bg-white border border-primary/5 hover:border-accent/50 transition-all duration-500 rounded-sm shadow-sm hover:shadow-xl hover:-translate-y-1"
          >
            <div className="mb-6 p-3 bg-surface w-fit rounded-sm group-hover:bg-accent group-hover:text-white transition-colors duration-500">
              <area.icon size={24} strokeWidth={1.5} />
            </div>
            <h3 className="font-serif text-xl font-semibold mb-4 group-hover:text-accent transition-colors">
              {area.title}
            </h3>
            <p className="text-primary/70 text-sm leading-relaxed mb-6">
              {area.description}
            </p>
            <button className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary/40 group-hover:text-accent transition-colors">
              Viac informácií
              <ArrowRight size={14} />
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
