import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import StarField from "@/components/StarField";
import Navigation from "@/components/Navigation";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const quickPrompts = [
  "What does my Aries sun mean?",
  "Is Scorpio compatible with Pisces?",
  "What does The Tower card mean?",
  "Give me a daily horoscope for Leo",
];

// Simple local AI responses (no backend needed)
function generateResponse(message: string): string {
  const lower = message.toLowerCase();

  if (lower.includes("compatibility") || lower.includes("compatible")) {
    return "Compatibility in astrology depends on multiple factors beyond sun signs — moon signs, Venus placements, and rising signs all play crucial roles. That said, fire signs (Aries, Leo, Sagittarius) typically harmonize with air signs (Gemini, Libra, Aquarius), while earth signs (Taurus, Virgo, Capricorn) connect deeply with water signs (Cancer, Scorpio, Pisces). For a comprehensive compatibility reading, I'd recommend analyzing both birth charts in detail.";
  }
  if (lower.includes("tower")) {
    return "The Tower (XVI) is one of the most powerful cards in the Major Arcana. It represents sudden upheaval, revelation, and the destruction of false structures. While it may seem frightening, The Tower ultimately serves liberation — it tears down what was built on unstable foundations so something authentic can emerge. In a reading, it often signals a breakthrough moment that, while challenging, leads to profound growth and clarity.";
  }
  if (lower.includes("horoscope") || lower.includes("daily")) {
    return "Today's cosmic energy is shaped by the Moon's current transit. Focus on grounding yourself in practical matters during the morning hours. The afternoon brings heightened intuition — trust your instincts on creative decisions. Evening hours favor reflection and rest. Key advice: don't force outcomes. The stars suggest allowing natural rhythm to guide your day. Pay attention to recurring themes or symbols — the universe may be sending you a message.";
  }
  if (lower.includes("aries")) {
    return "Aries, ruled by Mars, is the first sign of the zodiac — the pioneer, the initiator. An Aries Sun gives you natural leadership abilities, boundless energy, and a fearless approach to challenges. You thrive on competition and new beginnings. Your shadow side includes impatience and impulsivity. This placement suggests you're here to learn courage through action, to start things others won't, and to channel your fire constructively.";
  }
  if (lower.includes("tarot") || lower.includes("card")) {
    return "Tarot is a powerful tool for self-reflection and intuitive guidance. The 78-card deck consists of 22 Major Arcana cards (representing life's major themes and spiritual lessons) and 56 Minor Arcana cards (reflecting daily experiences). Each reading is a conversation between your conscious mind and deeper intuition. The cards don't predict a fixed future — they illuminate possibilities and hidden dynamics. Would you like me to explain a specific card?";
  }
  if (lower.includes("scorpio") || lower.includes("pisces")) {
    return "Scorpio and Pisces form one of the most intense and emotionally profound connections in the zodiac. Both water signs, they understand each other's emotional depth intuitively. Scorpio brings transformation, intensity, and psychological insight, while Pisces offers compassion, creativity, and spiritual transcendence. Together, they create a bond that operates on almost psychic levels. Challenges may arise from Scorpio's possessiveness meeting Pisces' need for freedom, but mutual empathy usually prevails.";
  }

  return "The cosmic patterns offer rich insights into your question. In astrology, every aspect of the cosmos — from planetary transits to lunar phases — carries meaning for our lives. Your question touches on themes that resonate with the current cosmic climate. I'd recommend reflecting on what area of your life feels most in flux right now, as that's likely where the universe is directing its transformative energy. Feel free to ask about specific signs, planets, or tarot cards for deeper guidance.";
}

const ChatPage = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Welcome to the AstroTalk Console. I'm your AI astrology assistant. Ask me about zodiac signs, horoscopes, tarot interpretations, or cosmic guidance.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { role: "user", content: text.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Simulate thinking delay
    await new Promise((r) => setTimeout(r, 800 + Math.random() * 600));

    const response = generateResponse(text);
    setIsTyping(false);
    setMessages((prev) => [...prev, { role: "assistant", content: response }]);
  };

  return (
    <div className="min-h-screen bg-background relative flex flex-col">
      <StarField />
      <Navigation />

      <main className="relative z-10 flex-1 flex flex-col pt-14 max-w-2xl mx-auto w-full">
        {/* Messages */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-6 space-y-1">
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={`py-3 ${msg.role === "user" ? "border-l-2 border-primary/30 pl-4" : ""}`}
            >
              <p className="text-[10px] font-mono-data uppercase tracking-wider text-muted-foreground mb-1">
                {msg.role === "user" ? "You" : "✧ AstroTalk"}
              </p>
              <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">
                {msg.content}
              </p>
            </motion.div>
          ))}

          {isTyping && (
            <div className="py-3">
              <p className="text-[10px] font-mono-data uppercase tracking-wider text-muted-foreground mb-1">
                ✧ AstroTalk
              </p>
              <div className="flex gap-1">
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    className="w-1.5 h-1.5 rounded-full bg-primary/50"
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Quick prompts */}
        {messages.length <= 1 && (
          <div className="px-4 pb-3 flex flex-wrap gap-2">
            {quickPrompts.map((prompt) => (
              <button
                key={prompt}
                onClick={() => sendMessage(prompt)}
                className="text-xs px-3 py-1.5 rounded-lg glass-card text-muted-foreground hover:text-foreground transition-colors"
              >
                {prompt}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <div className="p-4 border-t border-border/30">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex gap-2"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask the stars..."
              className="flex-1 bg-muted/30 border border-border/50 rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
              disabled={isTyping}
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              className="px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-medium disabled:opacity-40 transition-all hover:shadow-[0_0_15px_hsl(45_93%_47%/0.3)]"
            >
              Send
            </button>
          </form>
        </div>
      </main>
    </div>
  );
};

export default ChatPage;
