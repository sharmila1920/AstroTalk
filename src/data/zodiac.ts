export interface ZodiacSign {
  name: string;
  symbol: string;
  dates: string;
  element: string;
  ruling_planet: string;
  traits: string[];
  strengths: string[];
  weaknesses: string[];
  compatibility: string[];
  career: string;
  lucky_number: number;
  lucky_color: string;
  lucky_day: string;
  description: string;
}

export const zodiacSigns: ZodiacSign[] = [
  {
    name: "Aries", symbol: "♈", dates: "Mar 21 – Apr 19", element: "Fire", ruling_planet: "Mars",
    traits: ["Courageous", "Determined", "Confident", "Enthusiastic"],
    strengths: ["Natural leader", "Energetic", "Optimistic", "Honest"],
    weaknesses: ["Impatient", "Short-tempered", "Impulsive", "Aggressive"],
    compatibility: ["Leo", "Sagittarius", "Gemini", "Aquarius"],
    career: "Thrives in leadership roles, entrepreneurship, military, athletics, and emergency services.",
    lucky_number: 9, lucky_color: "Red", lucky_day: "Tuesday",
    description: "The first sign of the zodiac, Aries is a cardinal fire sign known for its pioneering spirit and fearless approach to life."
  },
  {
    name: "Taurus", symbol: "♉", dates: "Apr 20 – May 20", element: "Earth", ruling_planet: "Venus",
    traits: ["Reliable", "Patient", "Practical", "Devoted"],
    strengths: ["Dependable", "Creative", "Sensual", "Loyal"],
    weaknesses: ["Stubborn", "Possessive", "Uncompromising", "Materialistic"],
    compatibility: ["Cancer", "Virgo", "Capricorn", "Pisces"],
    career: "Excels in finance, agriculture, art, music, and culinary arts.",
    lucky_number: 6, lucky_color: "Green", lucky_day: "Friday",
    description: "A fixed earth sign, Taurus values stability, comfort, and the finer things in life."
  },
  {
    name: "Gemini", symbol: "♊", dates: "May 21 – Jun 20", element: "Air", ruling_planet: "Mercury",
    traits: ["Adaptable", "Outgoing", "Intelligent", "Curious"],
    strengths: ["Versatile", "Witty", "Social", "Communicative"],
    weaknesses: ["Nervous", "Inconsistent", "Indecisive", "Superficial"],
    compatibility: ["Aries", "Leo", "Libra", "Aquarius"],
    career: "Shines in journalism, teaching, sales, marketing, and technology.",
    lucky_number: 5, lucky_color: "Yellow", lucky_day: "Wednesday",
    description: "Mutable air sign represented by the twins, Gemini is the communicator and connector of the zodiac."
  },
  {
    name: "Cancer", symbol: "♋", dates: "Jun 21 – Jul 22", element: "Water", ruling_planet: "Moon",
    traits: ["Tenacious", "Imaginative", "Loyal", "Emotional"],
    strengths: ["Intuitive", "Nurturing", "Protective", "Compassionate"],
    weaknesses: ["Moody", "Clingy", "Manipulative", "Pessimistic"],
    compatibility: ["Taurus", "Virgo", "Scorpio", "Pisces"],
    career: "Natural in healthcare, social work, hospitality, and interior design.",
    lucky_number: 2, lucky_color: "Silver", lucky_day: "Monday",
    description: "Cardinal water sign ruled by the Moon, Cancer is deeply intuitive and sentimental."
  },
  {
    name: "Leo", symbol: "♌", dates: "Jul 23 – Aug 22", element: "Fire", ruling_planet: "Sun",
    traits: ["Creative", "Passionate", "Generous", "Warm-hearted"],
    strengths: ["Charismatic", "Loyal", "Brave", "Playful"],
    weaknesses: ["Arrogant", "Stubborn", "Self-centered", "Inflexible"],
    compatibility: ["Aries", "Gemini", "Libra", "Sagittarius"],
    career: "Thrives in entertainment, politics, management, and performing arts.",
    lucky_number: 1, lucky_color: "Gold", lucky_day: "Sunday",
    description: "Fixed fire sign ruled by the Sun, Leo radiates confidence, drama, and regality."
  },
  {
    name: "Virgo", symbol: "♍", dates: "Aug 23 – Sep 22", element: "Earth", ruling_planet: "Mercury",
    traits: ["Analytical", "Kind", "Hardworking", "Practical"],
    strengths: ["Detail-oriented", "Reliable", "Methodical", "Helpful"],
    weaknesses: ["Overly critical", "Shy", "Worry-prone", "Perfectionist"],
    compatibility: ["Taurus", "Cancer", "Scorpio", "Capricorn"],
    career: "Excels in research, editing, healthcare, accounting, and engineering.",
    lucky_number: 5, lucky_color: "Navy Blue", lucky_day: "Wednesday",
    description: "Mutable earth sign, Virgo approaches life with a keen eye for detail and a deep sense of humanity."
  },
  {
    name: "Libra", symbol: "♎", dates: "Sep 23 – Oct 22", element: "Air", ruling_planet: "Venus",
    traits: ["Diplomatic", "Fair-minded", "Social", "Gracious"],
    strengths: ["Charming", "Artistic", "Cooperative", "Balanced"],
    weaknesses: ["Indecisive", "Avoids confrontation", "Self-pity", "Carries grudges"],
    compatibility: ["Gemini", "Leo", "Sagittarius", "Aquarius"],
    career: "Natural in law, diplomacy, fashion, design, and counseling.",
    lucky_number: 7, lucky_color: "Pink", lucky_day: "Friday",
    description: "Cardinal air sign of balance, Libra seeks harmony, justice, and beauty in all things."
  },
  {
    name: "Scorpio", symbol: "♏", dates: "Oct 23 – Nov 21", element: "Water", ruling_planet: "Pluto",
    traits: ["Resourceful", "Brave", "Passionate", "Stubborn"],
    strengths: ["Determined", "Loyal", "Intuitive", "Magnetic"],
    weaknesses: ["Jealous", "Secretive", "Resentful", "Controlling"],
    compatibility: ["Cancer", "Virgo", "Capricorn", "Pisces"],
    career: "Thrives in investigation, psychology, surgery, and research.",
    lucky_number: 8, lucky_color: "Crimson", lucky_day: "Tuesday",
    description: "Fixed water sign of transformation, Scorpio lives to experience and express emotion."
  },
  {
    name: "Sagittarius", symbol: "♐", dates: "Nov 22 – Dec 21", element: "Fire", ruling_planet: "Jupiter",
    traits: ["Generous", "Idealistic", "Humorous", "Adventurous"],
    strengths: ["Optimistic", "Freedom-loving", "Philosophical", "Honest"],
    weaknesses: ["Promises more than can deliver", "Impatient", "Tactless", "Restless"],
    compatibility: ["Aries", "Leo", "Libra", "Aquarius"],
    career: "Excels in travel, education, philosophy, and outdoor professions.",
    lucky_number: 3, lucky_color: "Purple", lucky_day: "Thursday",
    description: "Mutable fire sign, the archer chases knowledge, freedom, and the meaning of life."
  },
  {
    name: "Capricorn", symbol: "♑", dates: "Dec 22 – Jan 19", element: "Earth", ruling_planet: "Saturn",
    traits: ["Responsible", "Disciplined", "Self-controlled", "Ambitious"],
    strengths: ["Persistent", "Practical", "Patient", "Strategic"],
    weaknesses: ["Know-it-all", "Unforgiving", "Condescending", "Pessimistic"],
    compatibility: ["Taurus", "Virgo", "Scorpio", "Pisces"],
    career: "Natural in management, administration, finance, and architecture.",
    lucky_number: 4, lucky_color: "Brown", lucky_day: "Saturday",
    description: "Cardinal earth sign ruled by Saturn, Capricorn masters the material world through discipline."
  },
  {
    name: "Aquarius", symbol: "♒", dates: "Jan 20 – Feb 18", element: "Air", ruling_planet: "Uranus",
    traits: ["Progressive", "Original", "Independent", "Humanitarian"],
    strengths: ["Visionary", "Inventive", "Intellectual", "Loyal"],
    weaknesses: ["Aloof", "Temperamental", "Uncompromising", "Detached"],
    compatibility: ["Aries", "Gemini", "Libra", "Sagittarius"],
    career: "Thrives in technology, science, social work, and innovation.",
    lucky_number: 11, lucky_color: "Electric Blue", lucky_day: "Saturday",
    description: "Fixed air sign, Aquarius is the humanitarian visionary of the zodiac, always looking to the future."
  },
  {
    name: "Pisces", symbol: "♓", dates: "Feb 19 – Mar 20", element: "Water", ruling_planet: "Neptune",
    traits: ["Compassionate", "Artistic", "Intuitive", "Gentle"],
    strengths: ["Empathetic", "Creative", "Wise", "Musical"],
    weaknesses: ["Fearful", "Overly trusting", "Escapist", "Idealistic"],
    compatibility: ["Taurus", "Cancer", "Scorpio", "Capricorn"],
    career: "Excels in arts, healing, spirituality, and creative writing.",
    lucky_number: 12, lucky_color: "Sea Green", lucky_day: "Thursday",
    description: "Mutable water sign, Pisces swims in the deepest waters of emotion, intuition, and imagination."
  },
];

export function getSignByDate(month: number, day: number): ZodiacSign {
  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return zodiacSigns[0];
  if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return zodiacSigns[1];
  if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return zodiacSigns[2];
  if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return zodiacSigns[3];
  if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return zodiacSigns[4];
  if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return zodiacSigns[5];
  if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return zodiacSigns[6];
  if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return zodiacSigns[7];
  if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return zodiacSigns[8];
  if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return zodiacSigns[9];
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return zodiacSigns[10];
  return zodiacSigns[11];
}
