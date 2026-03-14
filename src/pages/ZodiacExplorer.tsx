import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import StarField from "@/components/StarField";
import Navigation from "@/components/Navigation";
import { zodiacSigns } from "@/data/zodiac";

const transition = { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] as const };

const elementColors: Record<string, string> = {
  Fire: "text-red-400",
  Earth: "text-green-400",
  Air: "text-cyan-400",
  Water: "text-blue-400",
};

const ZodiacExplorer = () => {
  return (
    <div className="min-h-screen bg-background relative">
      <StarField />
      <Navigation />

      <main className="relative z-10 pt-20 pb-16 px-4">
        <div className="container max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={transition}
            className="mb-10"
          >
            <p className="text-xs font-mono-data uppercase tracking-[0.2em] text-muted-foreground mb-2">
              12 Signs · 4 Elements
            </p>
            <h1 className="text-3xl font-semibold tracking-tighter text-foreground">
              Zodiac Explorer
            </h1>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {zodiacSigns.map((sign, i) => (
              <motion.div
                key={sign.name}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...transition, delay: i * 0.04 }}
              >
                <Link
                  to={`/zodiac/${sign.name.toLowerCase()}`}
                  className="glass-card-hover block p-5 group"
                >
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-3xl group-hover:scale-110 transition-transform">
                      {sign.symbol}
                    </span>
                    <span className={`text-[10px] font-mono-data uppercase ${elementColors[sign.element]}`}>
                      {sign.element}
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold text-foreground mb-0.5">{sign.name}</h3>
                  <p className="text-[11px] font-mono-data text-muted-foreground">{sign.dates}</p>
                  <p className="text-xs text-muted-foreground mt-2 leading-relaxed line-clamp-2">
                    {sign.description}
                  </p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default ZodiacExplorer;
