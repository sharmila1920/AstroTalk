import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import StarField from "@/components/StarField";
import Navigation from "@/components/Navigation";
import { zodiacSigns } from "@/data/zodiac";

const transition = { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] as const };

const ZodiacDetail = () => {
  const { sign: signParam } = useParams();
  const sign = zodiacSigns.find(
    (s) => s.name.toLowerCase() === signParam?.toLowerCase()
  );

  if (!sign) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Sign not found.</p>
      </div>
    );
  }

  const sections = [
    { title: "Personality", content: sign.traits.join(" · ") },
    { title: "Strengths", content: sign.strengths.join(" · ") },
    { title: "Weaknesses", content: sign.weaknesses.join(" · ") },
    { title: "Compatibility", content: sign.compatibility.join(" · ") },
    { title: "Career", content: sign.career },
  ];

  return (
    <div className="min-h-screen bg-background relative">
      <StarField />
      <Navigation />

      <main className="relative z-10 pt-20 pb-16 px-4">
        <div className="container max-w-2xl">
          <Link
            to="/zodiac"
            className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground mb-6"
          >
            ← Back to Zodiac
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={transition}
            className="glass-card p-6 md:p-8 mb-6"
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="text-5xl">{sign.symbol}</span>
              <div>
                <h1 className="text-2xl font-semibold tracking-tighter text-foreground">
                  {sign.name}
                </h1>
                <p className="text-xs font-mono-data text-muted-foreground">
                  {sign.dates} · {sign.element} · {sign.ruling_planet}
                </p>
              </div>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              {sign.description}
            </p>

            <div className="grid grid-cols-3 gap-3 mb-6">
              {[
                { label: "Lucky Number", value: sign.lucky_number },
                { label: "Lucky Color", value: sign.lucky_color },
                { label: "Lucky Day", value: sign.lucky_day },
              ].map((item) => (
                <div key={item.label} className="bg-muted/30 rounded-xl p-3 text-center">
                  <p className="text-[10px] font-mono-data uppercase text-muted-foreground tracking-wider mb-1">
                    {item.label}
                  </p>
                  <p className="text-sm font-semibold text-primary">{item.value}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="space-y-3">
            {sections.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...transition, delay: 0.1 + i * 0.04 }}
                className="glass-card p-5"
              >
                <h3 className="text-xs font-mono-data uppercase tracking-wider text-muted-foreground mb-2">
                  {s.title}
                </h3>
                <p className="text-sm text-foreground leading-relaxed">{s.content}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default ZodiacDetail;
