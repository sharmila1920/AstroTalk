import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import StarField from "@/components/StarField";
import Navigation from "@/components/Navigation";
import TarotCardComponent from "@/components/TarotCardComponent";
import { pullCards, TarotCard } from "@/data/tarot";

const transition = { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] as const };
const labels = ["Past", "Present", "Future"];

const TarotReading = () => {
  const [cards, setCards] = useState<TarotCard[] | null>(null);
  const [flipped, setFlipped] = useState<boolean[]>([false, false, false]);
  const [showInterpretation, setShowInterpretation] = useState(false);

  const handleShuffle = () => {
    setCards(pullCards(3));
    setFlipped([false, false, false]);
    setShowInterpretation(false);
  };

  const handleFlip = (index: number) => {
    setFlipped((prev) => {
      const next = [...prev];
      next[index] = !next[index];
      return next;
    });
  };

  const allFlipped = flipped.every(Boolean);

  return (
    <div className="min-h-screen bg-background relative">
      <StarField />
      <Navigation />

      <main className="relative z-10 pt-20 pb-16 px-4">
        <div className="container max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={transition}
            className="text-center mb-10"
          >
            <p className="text-xs font-mono-data uppercase tracking-[0.2em] text-muted-foreground mb-2">
              Major Arcana · 3-Card Spread
            </p>
            <h1 className="text-3xl font-semibold tracking-tighter text-foreground mb-3">
              Tarot Reading
            </h1>
            <p className="text-sm text-muted-foreground max-w-md mx-auto">
              Shuffle the deck, then tap each card to reveal your reading.
            </p>
          </motion.div>

          {!cards ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-center"
            >
              <button
                onClick={handleShuffle}
                className="px-8 py-3 rounded-xl bg-primary text-primary-foreground font-medium text-sm transition-all hover:shadow-[0_0_30px_hsl(45_93%_47%/0.3)] animate-pulse-glow"
              >
                Shuffle & Draw
              </button>
            </motion.div>
          ) : (
            <>
              <div className="flex flex-wrap justify-center gap-6 md:gap-10 mb-10">
                {cards.map((card, i) => (
                  <TarotCardComponent
                    key={card.id}
                    card={card}
                    isFlipped={flipped[i]}
                    onClick={() => handleFlip(i)}
                    label={labels[i]}
                    delay={i * 0.15}
                  />
                ))}
              </div>

              <AnimatePresence>
                {allFlipped && (
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={transition}
                    className="space-y-4"
                  >
                    {!showInterpretation ? (
                      <div className="text-center">
                        <button
                          onClick={() => setShowInterpretation(true)}
                          className="px-6 py-2.5 rounded-xl bg-secondary text-secondary-foreground text-sm font-medium transition-all hover:shadow-[0_0_20px_hsl(263_70%_50%/0.3)]"
                        >
                          Reveal Interpretation
                        </button>
                      </div>
                    ) : (
                      cards.map((card, i) => (
                        <motion.div
                          key={card.id}
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ ...transition, delay: i * 0.1 }}
                          className="glass-card p-5"
                        >
                          <div className="flex items-baseline gap-2 mb-2">
                            <span className="text-xs font-mono-data text-primary uppercase tracking-wider">
                              {labels[i]}
                            </span>
                            <span className="text-sm font-semibold text-foreground">
                              {card.name}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground leading-relaxed mb-2">
                            {card.description}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            <span className="text-foreground/70">Upright:</span> {card.meaning_upright}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            <span className="text-foreground/70">Reversed:</span> {card.meaning_reversed}
                          </p>
                        </motion.div>
                      ))
                    )}

                    <div className="text-center pt-4">
                      <button
                        onClick={handleShuffle}
                        className="px-5 py-2 rounded-xl glass-card text-foreground text-sm hover:bg-muted/50 transition-colors"
                      >
                        New Reading
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          )}
        </div>
      </main>
    </div>
  );
};

export default TarotReading;
