import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import StarField from "@/components/StarField";
import Navigation from "@/components/Navigation";
import ZodiacWheel from "@/components/ZodiacWheel";
import { getSignByDate } from "@/data/zodiac";

const transition = { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] as const };

const Index = () => {
  const now = new Date();
  const currentSign = getSignByDate(now.getMonth() + 1, now.getDate());

  return (
    <div className="min-h-screen bg-background relative">
      <StarField />
      <Navigation />

      <main className="relative z-10 pt-14">
        {/* Hero */}
        <section className="min-h-[85vh] flex flex-col items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...transition, delay: 0.1 }}
            className="text-center mb-10"
          >
            <p className="text-xs font-mono-data uppercase tracking-[0.3em] text-muted-foreground mb-4">
              AstroTalk Platform
            </p>
            <h1 className="text-4xl md:text-6xl font-semibold tracking-tighter text-foreground mb-3">
              The universe, <span className="gold-text">calculated.</span>
            </h1>
            <p className="text-base text-muted-foreground max-w-md mx-auto leading-relaxed">
              Precision astrology, interactive tarot, and AI-powered cosmic guidance — 
              all in one instrument.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ ...transition, delay: 0.3 }}
          >
            <ZodiacWheel />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ ...transition, delay: 0.5 }}
            className="mt-8 flex flex-col items-center gap-3"
          >
            <p className="text-xs font-mono-data text-muted-foreground">
              Current Sun Sign: <span className="text-primary">{currentSign.symbol} {currentSign.name}</span>
            </p>
            <div className="flex gap-3">
              <Link
                to="/zodiac"
                className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-medium transition-all hover:shadow-[0_0_20px_hsl(45_93%_47%/0.3)]"
              >
                Explore Zodiac
              </Link>
              <Link
                to="/tarot"
                className="px-5 py-2.5 rounded-xl glass-card text-foreground text-sm font-medium transition-all hover:bg-muted/50"
              >
                Begin Reading
              </Link>
            </div>
          </motion.div>
        </section>

        {/* Features */}
        <section className="py-20 px-4">
          <div className="container max-w-4xl grid md:grid-cols-3 gap-4">
            {[
              { icon: "♈", title: "Zodiac Explorer", desc: "Deep profiles for all 12 signs with compatibility, career, and daily horoscopes.", link: "/zodiac" },
              { icon: "🂠", title: "Tarot Reading", desc: "Interactive 3-card spread with the Major Arcana. Past, Present, Future.", link: "/tarot" },
              { icon: "◉", title: "Consult the Stars", desc: "AI-powered astrology assistant for personalized cosmic guidance.", link: "/chat" },
            ].map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ ...transition, delay: i * 0.1 }}
              >
                <Link to={f.link} className="glass-card-hover block p-6 h-full">
                  <span className="text-2xl mb-3 block">{f.icon}</span>
                  <h3 className="text-sm font-semibold text-foreground mb-1">{f.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{f.desc}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Index;
