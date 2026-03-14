import { motion } from "framer-motion";
import { zodiacSigns } from "@/data/zodiac";
import { useNavigate } from "react-router-dom";

interface Props {
  activeIndex?: number;
}

const ZodiacWheel = ({ activeIndex }: Props) => {
  const navigate = useNavigate();
  const radius = 140;

  return (
    <div className="relative w-[340px] h-[340px] mx-auto">
      {/* Outer ring */}
      <div className="absolute inset-0 rounded-full border border-border/30" />
      <div className="absolute inset-4 rounded-full border border-border/20" />

      {/* Center */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="w-16 h-16 rounded-full border border-primary/20 flex items-center justify-center"
        >
          <span className="gold-text text-2xl">☉</span>
        </motion.div>
      </div>

      {/* Signs */}
      {zodiacSigns.map((sign, i) => {
        const angle = (i * 30 - 90) * (Math.PI / 180);
        const x = Math.cos(angle) * radius + 170 - 20;
        const y = Math.sin(angle) * radius + 170 - 20;
        const isActive = activeIndex === i;

        return (
          <motion.button
            key={sign.name}
            onClick={() => navigate(`/zodiac/${sign.name.toLowerCase()}`)}
            className={`absolute w-10 h-10 rounded-xl flex items-center justify-center text-lg transition-colors ${
              isActive
                ? "bg-primary/20 text-primary cosmic-glow"
                : "bg-muted/30 text-muted-foreground hover:bg-muted/50 hover:text-foreground"
            }`}
            style={{ left: x, top: y }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            title={sign.name}
          >
            {sign.symbol}
          </motion.button>
        );
      })}
    </div>
  );
};

export default ZodiacWheel;
