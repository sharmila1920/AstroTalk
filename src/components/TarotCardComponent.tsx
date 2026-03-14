import { motion } from "framer-motion";
import { TarotCard } from "@/data/tarot";
import tarotBack from "@/assets/tarot-back.png";

interface Props {
  card: TarotCard;
  isFlipped: boolean;
  onClick: () => void;
  label?: string;
  delay?: number;
}

const TarotCardComponent = ({ card, isFlipped, onClick, label, delay = 0 }: Props) => {
  return (
    <div className="flex flex-col items-center gap-3">
      {label && (
        <span className="text-xs font-mono-data uppercase tracking-widest text-muted-foreground">
          {label}
        </span>
      )}
      <motion.div
        className="relative cursor-pointer"
        style={{ perspective: 1000, width: 160, height: 280 }}
        onClick={onClick}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay, duration: 0.4, ease: [0.25, 0.1, 0.25, 1] as const }}
        whileHover={{ y: -8 }}
        whileTap={{ scale: 0.98 }}
      >
        <motion.div
          className="w-full h-full relative"
          style={{ transformStyle: "preserve-3d" }}
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] as const }}
        >
          {/* Back */}
          <div
            className="absolute inset-0 rounded-2xl overflow-hidden border border-primary/20"
            style={{ backfaceVisibility: "hidden" }}
          >
            <img src={tarotBack} alt="Tarot card back" className="w-full h-full object-cover" />
          </div>

          {/* Front */}
          <div
            className="absolute inset-0 rounded-2xl overflow-hidden border border-primary/30"
            style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
          >
            <img src={card.image} alt={card.name} className="w-full h-full object-cover" />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default TarotCardComponent;
