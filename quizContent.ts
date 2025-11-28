
import { LevelData, QuizQuestion, QuizOption, KahootQuizSet } from './types';

interface QuizTemplate {
  q: string;
  a: string;
  d: string[];
  mult?: number;
}

// Helper to create options
const createOptions = (correct: string, distractions: string[]): QuizOption[] => {
  const opts = [
    { id: 'opt_c', text: correct, isCorrect: true },
    ...distractions.map((d, i) => ({ id: `opt_${i}`, text: d, isCorrect: false }))
  ];
  return opts.sort(() => Math.random() - 0.5);
};

// --- DATA BANK FROM PDF ---

// 9.1 Greetings & Handshakes
const BANK_GREETINGS: QuizTemplate[] = [
  { q: "In Tibet, people stick their ___ out to greet each other.", a: "tongues", d: ["hands", "noses", "ears"], mult: 2 },
  { q: "In the USA, a firm handshake shows you are ___.", a: "confident", d: ["rude", "weak", "shy"] },
  { q: "A loose handshake might make people think you are ___.", a: "weak", d: ["strong", "aggressive", "friendly"] },
  { q: "In Argentina, people ___ when they greet friends.", a: "kiss", d: ["clap", "bow", "jump"] },
  { q: "The Maoris in New Zealand ___ noses and foreheads.", a: "press", d: ["rub", "hit", "shake"], mult: 2 },
  { q: "In Mozambique, people ___ three times before saying hello.", a: "clap hands", d: ["stomp feet", "nod heads", "blink eyes"], mult: 2 },
  { q: "In the UAE, men touch their noses and ___.", a: "foreheads", d: ["ears", "cheeks", "shoulders"] },
  { q: "In China, people put hands together at ___ level.", a: "chest", d: ["waist", "head", "knee"] },
  { q: "The handshake started as a sign of ___ in the 5th century BC.", a: "peace", d: ["war", "money", "love"] },
  { q: "Men showed their hands to prove they held no ___.", a: "weapons", d: ["money", "gifts", "food"] },
];

// 9.1 Grammar: If + Present + Will/Might
const BANK_GRAMMAR_IF: QuizTemplate[] = [
  { q: "If you shake hands too strong, you ___ seem rude.", a: "will", d: ["did", "have", "are"] },
  { q: "If we are not certain, we use ___ instead of 'will'.", a: "might", d: ["must", "should", "do"] },
  { q: "If you plan to do business abroad, you ___ need to learn the rules.", a: "will", d: ["would", "had", "did"] },
  { q: "They ___ catch an illness if they shake everyone's hand.", a: "might", d: ["will to", "did", "have"] },
  { q: "If the clause comes second, we ___ use a comma.", a: "don't", d: ["must", "always", "will"] },
  { q: "People ___ think you are unfriendly if you refuse a handshake.", a: "will", d: ["won't", "don't", "aren't"] },
  { q: "If I ___ a cold, I won't be the end of the world.", a: "get", d: ["will get", "got", "getting"] },
  { q: "You ___ pass germs if you don't wash your hands.", a: "might", d: ["did", "are", "have"] },
];

// 9.2 Nature & Paleo
const BANK_PALEO: QuizTemplate[] = [
  { q: "The Paleo movement says we should eat like ___ people.", a: "Palaeolithic", d: ["Modern", "Future", "Rich"], mult: 2 },
  { q: "Paleolithic times were about ___ years ago.", a: "40,000", d: ["4,000", "400", "4,000,000"], mult: 2 },
  { q: "Paleo followers believe we should avoid ___ food.", a: "junk", d: ["fresh", "tasty", "natural"] },
  { q: "We need gentle exercise like ___.", a: "walking", d: ["sprinting", "fighting", "driving"] },
  { q: "If I don't get enough sunlight, I feel a bit ___.", a: "depressed", d: ["happy", "excited", "strong"] },
  { q: "Prehistoric people didn't get modern ___ like diabetes.", a: "diseases", d: ["friends", "hobbies", "toys"] },
  { q: "You should reduce your ___ levels.", a: "stress", d: ["happiness", "energy", "vitamin"] },
  { q: "Vitamin D comes from the ___.", a: "sun", d: ["moon", "rain", "ground"] },
  { q: "Paleo diet includes meat, vegetables, and ___.", a: "fruit", d: ["bread", "pasta", "cake"] },
  { q: "Weight-lifting is an example of ___ activity.", a: "intense", d: ["gentle", "lazy", "bad"] },
];

// 9.2 Grammar: Future Time Clauses
const BANK_GRAMMAR_TIME: QuizTemplate[] = [
  { q: "I'll get back to you as soon as I ___.", a: "know", d: ["will know", "knew", "knowing"] },
  { q: "Before I ___ too old, I want to travel.", a: "get", d: ["will get", "got", "getting"] },
  { q: "When you ___, the instructor will assess you.", a: "arrive", d: ["will arrive", "arrived", "arriving"] },
  { q: "I will feel better after I ___ some exercise.", a: "do", d: ["will do", "did", "done"] },
  { q: "We use present tense after words like 'when' and ___.", a: "as soon as", d: ["will", "tomorrow", "later"], mult: 2 },
  { q: "She will call you before she ___.", a: "leaves", d: ["will leave", "left", "leaving"] },
  { q: "I'll keep doing this until I ___ results.", a: "see", d: ["will see", "saw", "seen"] },
];

// 9.3 Social Media & Verbs+Preps
const BANK_VERBS_PREPS: QuizTemplate[] = [
  { q: "Ilaria depends ___ social media for her job.", a: "on", d: ["in", "of", "at"] },
  { q: "She worries ___ spending too much time online.", a: "about", d: ["for", "of", "in"] },
  { q: "Her day consists ___ checking sites.", a: "of", d: ["in", "on", "for"] },
  { q: "I don't believe ___ ghosts.", a: "in", d: ["on", "at", "to"] },
  { q: "This book belongs ___ me.", a: "to", d: ["for", "with", "at"] },
  { q: "I often dream ___ flying.", a: "of", d: ["in", "on", "to"] },
  { q: "What happened ___ your phone?", a: "to", d: ["at", "on", "with"] },
  { q: "He works ___ a large company.", a: "for", d: ["to", "of", "about"] },
  { q: "Success doesn't depend ___ luck.", a: "on", d: ["in", "at", "of"] },
  { q: "Don't think ___ work when you are home.", a: "about", d: ["for", "to", "at"] },
  { q: "Wait ___ me!", a: "for", d: ["to", "of", "at"] },
  { q: "Look ___ your little brother.", a: "after", d: ["for", "to", "on"] },
];

// Combine all for generator
const MASTER_BANK: QuizTemplate[] = [
  ...BANK_GREETINGS, ...BANK_GRAMMAR_IF, ...BANK_PALEO, ...BANK_GRAMMAR_TIME, ...BANK_VERBS_PREPS
];

// --- GENERATORS ---

export const generateKahootSets = (): KahootQuizSet[] => {
  const sets: KahootQuizSet[] = [];
  const titles = [
    "1. Global Greetings", "2. If... Will...", "3. Paleo Power", "4. Time Travelers", 
    "5. Social Media Life", "6. Verbs & Preps 101", "7. Grammar Master", 
    "8. Vocabulary King", "9. The Impossible Quiz", "10. Final Review"
  ];

  const topicMixes = [
    BANK_GREETINGS, 
    BANK_GRAMMAR_IF, 
    BANK_PALEO, 
    BANK_GRAMMAR_TIME, 
    BANK_VERBS_PREPS,
    BANK_VERBS_PREPS,
    [...BANK_GRAMMAR_IF, ...BANK_GRAMMAR_TIME],
    [...BANK_GREETINGS, ...BANK_PALEO],
    MASTER_BANK,
    MASTER_BANK
  ];

  for (let i = 0; i < 10; i++) {
    const questions: QuizQuestion[] = [];
    const source = topicMixes[i];

    // Generate 15 questions
    for (let q = 0; q < 15; q++) {
      const template = source[q % source.length];
      questions.push({
        id: (i * 100) + q,
        question: template.q,
        options: createOptions(template.a, template.d),
        timeLimit: 20,
        pointsMultiplier: template.mult || (q % 5 === 4 ? 2 : 1) // Double points for specific or every 5th q
      });
    }

    sets.push({
      id: `kahoot_${i + 1}`,
      title: titles[i],
      description: `${questions.length} Questions • ${i === 8 ? "Extreme Difficulty" : "Standard Mode"}`,
      questions: questions
    });
  }
  return sets;
};

export const KAHOOT_SETS = generateKahootSets();

const generateStudentLevels = (): LevelData[] => {
  const levels: LevelData[] = [];
  for (let i = 1; i <= 30; i++) {
    let sourceArray = MASTER_BANK;
    let topic = "General Review";
    
    if (i <= 6) { topic = "9.1 Greetings"; sourceArray = BANK_GREETINGS; }
    else if (i <= 12) { topic = "9.1 Grammar"; sourceArray = BANK_GRAMMAR_IF; }
    else if (i <= 18) { topic = "9.2 Paleo Lifestyle"; sourceArray = BANK_PALEO; }
    else if (i <= 24) { topic = "9.2 Future Time"; sourceArray = BANK_GRAMMAR_TIME; }
    else { topic = "9.3 Verbs & Preps"; sourceArray = BANK_VERBS_PREPS; }

    const questions: QuizQuestion[] = [];
    for (let q = 0; q < 10; q++) {
      const template = sourceArray[q % sourceArray.length];
      questions.push({
        id: i * 1000 + q,
        question: template.q,
        options: createOptions(template.a, template.d),
        timeLimit: Math.max(10, 25 - Math.floor(i / 2))
      });
    }

    levels.push({
      id: i,
      title: `Level ${i}`,
      topic,
      description: "Complete to earn stars",
      questions,
      minScoreToUnlock: 0
    });
  }
  return levels;
};

export const STUDENT_LEVELS = generateStudentLevels();

// Default Export for Legacy
export const QUIZ_QUESTIONS = KAHOOT_SETS[0].questions;
