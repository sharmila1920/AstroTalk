import tarot00 from "@/assets/tarot/00-fool.png";
import tarot01 from "@/assets/tarot/01-magician.png";
import tarot02 from "@/assets/tarot/02-high-priestess.png";
import tarot03 from "@/assets/tarot/03-empress.png";
import tarot04 from "@/assets/tarot/04-emperor.png";
import tarot05 from "@/assets/tarot/05-hierophant.png";
import tarot06 from "@/assets/tarot/06-lovers.png";
import tarot07 from "@/assets/tarot/07-chariot.png";
import tarot08 from "@/assets/tarot/08-strength.png";
import tarot09 from "@/assets/tarot/09-hermit.png";
import tarot10 from "@/assets/tarot/10-wheel.png";
import tarot11 from "@/assets/tarot/11-justice.png";
import tarot12 from "@/assets/tarot/12-hanged-man.png";
import tarot13 from "@/assets/tarot/13-death.png";
import tarot14 from "@/assets/tarot/14-temperance.png";
import tarot15 from "@/assets/tarot/15-devil.png";
import tarot16 from "@/assets/tarot/16-tower.png";
import tarot17 from "@/assets/tarot/17-star.png";
import tarot18 from "@/assets/tarot/18-moon.png";
import tarot19 from "@/assets/tarot/19-sun.png";
import tarot20 from "@/assets/tarot/20-judgement.png";
import tarot21 from "@/assets/tarot/21-world.png";

export interface TarotCard {
  id: number;
  name: string;
  arcana: "Major" | "Minor";
  meaning_upright: string;
  meaning_reversed: string;
  description: string;
  keywords: string[];
  image: string;
}

const images = [tarot00, tarot01, tarot02, tarot03, tarot04, tarot05, tarot06, tarot07, tarot08, tarot09, tarot10, tarot11, tarot12, tarot13, tarot14, tarot15, tarot16, tarot17, tarot18, tarot19, tarot20, tarot21];

export const majorArcana: TarotCard[] = [
  { id: 0, name: "The Fool", arcana: "Major", meaning_upright: "New beginnings, innocence, spontaneity, free spirit", meaning_reversed: "Recklessness, fear of the unknown, risk-taking", description: "The Fool represents new beginnings and the start of a journey. It speaks of unlimited potential and trust in the universe.", keywords: ["beginnings", "innocence", "adventure"], image: images[0] },
  { id: 1, name: "The Magician", arcana: "Major", meaning_upright: "Manifestation, resourcefulness, power, inspired action", meaning_reversed: "Manipulation, poor planning, untapped talents", description: "The Magician channels the power of the universe. You have the tools, resources, and energy to manifest your desires.", keywords: ["power", "skill", "concentration"], image: images[1] },
  { id: 2, name: "The High Priestess", arcana: "Major", meaning_upright: "Intuition, sacred knowledge, divine feminine, subconscious mind", meaning_reversed: "Secrets, withdrawal, silence, repressed feelings", description: "The High Priestess sits at the threshold of the conscious and subconscious, guarding sacred wisdom.", keywords: ["intuition", "mystery", "wisdom"], image: images[2] },
  { id: 3, name: "The Empress", arcana: "Major", meaning_upright: "Femininity, beauty, nature, nurturing, abundance", meaning_reversed: "Creative block, dependence on others, emptiness", description: "The Empress embodies Mother Nature — she represents creation, fertility, and the abundance of the earth.", keywords: ["fertility", "beauty", "nature"], image: images[3] },
  { id: 4, name: "The Emperor", arcana: "Major", meaning_upright: "Authority, structure, control, fatherhood, stability", meaning_reversed: "Domination, rigidity, inflexibility, tyranny", description: "The Emperor represents supreme authority, structure, and the power of logic and reason.", keywords: ["authority", "structure", "control"], image: images[4] },
  { id: 5, name: "The Hierophant", arcana: "Major", meaning_upright: "Spiritual wisdom, tradition, conformity, education", meaning_reversed: "Personal beliefs, freedom, challenging the status quo", description: "The Hierophant represents spiritual wisdom, religious beliefs, and institutional knowledge.", keywords: ["tradition", "spirituality", "guidance"], image: images[5] },
  { id: 6, name: "The Lovers", arcana: "Major", meaning_upright: "Love, harmony, relationships, values alignment, choices", meaning_reversed: "Self-love, disharmony, imbalance, misalignment", description: "The Lovers card represents perfect union, harmony, and the alignment of values and choices.", keywords: ["love", "union", "choice"], image: images[6] },
  { id: 7, name: "The Chariot", arcana: "Major", meaning_upright: "Control, willpower, success, ambition, determination", meaning_reversed: "Lack of control, opposition, aggression", description: "The Chariot represents conquest, victory, and the triumph of will over obstacles.", keywords: ["victory", "willpower", "determination"], image: images[7] },
  { id: 8, name: "Strength", arcana: "Major", meaning_upright: "Inner strength, bravery, compassion, focus, persuasion", meaning_reversed: "Self-doubt, weakness, insecurity, raw emotion", description: "Strength represents the mastery of emotions through compassion, patience, and inner calm.", keywords: ["courage", "patience", "compassion"], image: images[8] },
  { id: 9, name: "The Hermit", arcana: "Major", meaning_upright: "Soul-searching, introspection, being alone, inner guidance", meaning_reversed: "Isolation, loneliness, withdrawal, anti-social", description: "The Hermit retreats from the world to find truth within. A time for deep reflection.", keywords: ["introspection", "solitude", "guidance"], image: images[9] },
  { id: 10, name: "Wheel of Fortune", arcana: "Major", meaning_upright: "Good luck, karma, life cycles, destiny, a turning point", meaning_reversed: "Bad luck, resistance to change, breaking cycles", description: "The Wheel of Fortune reminds us that change is the only constant. Cycles turn, fate moves.", keywords: ["destiny", "change", "cycles"], image: images[10] },
  { id: 11, name: "Justice", arcana: "Major", meaning_upright: "Justice, fairness, truth, cause and effect, law", meaning_reversed: "Unfairness, dishonesty, lack of accountability", description: "Justice represents truth, fairness, and the law of cause and effect.", keywords: ["fairness", "truth", "balance"], image: images[11] },
  { id: 12, name: "The Hanged Man", arcana: "Major", meaning_upright: "Pause, surrender, letting go, new perspectives", meaning_reversed: "Delays, resistance, stalling, indecision", description: "The Hanged Man sees the world from a new perspective, finding enlightenment through surrender.", keywords: ["surrender", "perspective", "sacrifice"], image: images[12] },
  { id: 13, name: "Death", arcana: "Major", meaning_upright: "Endings, change, transformation, transition", meaning_reversed: "Resistance to change, personal transformation, inner purging", description: "Death signals the end of a major phase. It is transformation — clearing the old for the new.", keywords: ["transformation", "endings", "rebirth"], image: images[13] },
  { id: 14, name: "Temperance", arcana: "Major", meaning_upright: "Balance, moderation, patience, purpose, meaning", meaning_reversed: "Imbalance, excess, self-healing, realignment", description: "Temperance brings balance, patience, and the blending of opposites into harmony.", keywords: ["balance", "moderation", "harmony"], image: images[14] },
  { id: 15, name: "The Devil", arcana: "Major", meaning_upright: "Shadow self, attachment, addiction, restriction", meaning_reversed: "Releasing limiting beliefs, exploring dark thoughts, detachment", description: "The Devil represents the shadow side — bondage, materialism, and unhealthy attachments.", keywords: ["temptation", "bondage", "shadow"], image: images[15] },
  { id: 16, name: "The Tower", arcana: "Major", meaning_upright: "Sudden change, upheaval, chaos, revelation, awakening", meaning_reversed: "Personal transformation, fear of change, averting disaster", description: "The Tower strikes without warning, tearing down false structures to reveal truth.", keywords: ["upheaval", "revelation", "change"], image: images[16] },
  { id: 17, name: "The Star", arcana: "Major", meaning_upright: "Hope, faith, purpose, renewal, spirituality", meaning_reversed: "Lack of faith, despair, disconnection, discouragement", description: "The Star shines after the storm, bringing hope, inspiration, and serenity.", keywords: ["hope", "renewal", "inspiration"], image: images[17] },
  { id: 18, name: "The Moon", arcana: "Major", meaning_upright: "Illusion, fear, anxiety, subconscious, intuition", meaning_reversed: "Release of fear, repressed emotions, inner confusion", description: "The Moon illuminates the realm of dreams, intuition, and the unconscious.", keywords: ["illusion", "intuition", "dreams"], image: images[18] },
  { id: 19, name: "The Sun", arcana: "Major", meaning_upright: "Positivity, fun, warmth, success, vitality", meaning_reversed: "Inner child, feeling down, overly optimistic", description: "The Sun radiates joy, success, and the warmth of total enlightenment.", keywords: ["joy", "success", "vitality"], image: images[19] },
  { id: 20, name: "Judgement", arcana: "Major", meaning_upright: "Judgement, rebirth, inner calling, absolution", meaning_reversed: "Self-doubt, inner critic, ignoring the call", description: "Judgement calls for reflection, evaluation, and the answering of a higher purpose.", keywords: ["rebirth", "calling", "reflection"], image: images[20] },
  { id: 21, name: "The World", arcana: "Major", meaning_upright: "Completion, integration, accomplishment, travel", meaning_reversed: "Seeking personal closure, short-cuts, delays", description: "The World represents completion of a major life cycle and the celebration of achievement.", keywords: ["completion", "wholeness", "achievement"], image: images[21] },
];

export function shuffleDeck(): TarotCard[] {
  const deck = [...majorArcana];
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

export function pullCards(count: number = 3): TarotCard[] {
  const deck = shuffleDeck();
  return deck.slice(0, count);
}
