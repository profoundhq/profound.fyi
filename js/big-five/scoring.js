// Big Five personality test: the 50-item IPIP Big-Five Factor Markers from
// Lewis Goldberg's International Personality Item Pool, which is in the
// public domain. Each item is rated from 1 (very inaccurate) to 5 (very
// accurate) as a description of you. Items keep the published order, which
// mixes the traits so people do not answer one trait in a block. The wording
// adds "I" and uses British spelling. Pure functions only, so the scoring
// can be tested without a browser.

export const TRAITS = [
  {
    id: "extraversion",
    name: "Extraversion",
    low: "Reserved",
    high: "Outgoing",
    summary: "How much you draw energy from people, conversation, and activity.",
    bands: {
      high: "You are likely to enjoy company, start conversations, and think out loud. People and activity tend to give you energy.",
      middle: "You probably adapt to the setting: sociable in some situations, preferring quiet in others.",
      low: "You are likely to prefer smaller groups and quieter settings, think before you speak, and recharge on your own.",
    },
    strengths: {
      high: "Building connections, bringing energy to a group, and speaking up early.",
      low: "Listening, sustained focus, and considered contributions.",
    },
    watch: {
      high: "Filling the space so quieter people go unheard, or deciding before others have had time to think.",
      low: "Good ideas staying unsaid in fast, noisy discussions.",
    },
    questions: [
      "Which parts of your work give you energy, and which drain it?",
      "How do you make sure your thinking is heard, and that others have room for theirs?",
    ],
  },
  {
    id: "agreeableness",
    name: "Agreeableness",
    low: "Challenging",
    high: "Accommodating",
    summary: "How much you focus on cooperation, warmth, and other people's needs.",
    bands: {
      high: "You are likely to be warm and trusting, keen to help, and keen to keep relationships smooth.",
      middle: "You probably balance cooperation with a willingness to push back when it matters.",
      low: "You are likely to be direct and sceptical, and comfortable challenging people and ideas.",
    },
    strengths: {
      high: "Building trust, supporting others, and making collaboration easy.",
      low: "Candour, making tough calls, and spotting weak ideas.",
    },
    watch: {
      high: "Avoiding disagreements that need to happen, or taking on too much to help others.",
      low: "Coming across as cold, or overlooking how a decision lands with people.",
    },
    questions: [
      "When did you last hold back a disagreement, or push one harder than it needed?",
      "Who do you find it easiest to work with, and who hardest? What does that tell you?",
    ],
  },
  {
    id: "conscientiousness",
    name: "Conscientiousness",
    low: "Flexible",
    high: "Organised",
    summary: "How much you plan, organise, and follow through.",
    bands: {
      high: "You are likely to plan ahead, pay attention to detail, and follow through on what you start.",
      middle: "You probably plan where it matters and stay flexible elsewhere.",
      low: "You are likely to be spontaneous and flexible, comfortable with loose ends, and quick to change course.",
    },
    strengths: {
      high: "Reliability, attention to detail, and seeing things through.",
      low: "Adapting to change, improvising, and keeping the bigger picture in view.",
    },
    watch: {
      high: "Perfectionism, or holding on to a plan after it has stopped making sense.",
      low: "Missed details or deadlines that others were relying on.",
    },
    questions: [
      "Where does structure help your work, and where does it get in the way?",
      "What do the people who depend on you need from you to plan their own work?",
    ],
  },
  {
    id: "stability",
    name: "Emotional stability",
    low: "Sensitive",
    high: "Steady",
    summary: "How evenly you respond to stress, setbacks, and uncertainty.",
    bands: {
      high: "You are likely to stay calm and steady under pressure, and to recover quickly from setbacks.",
      middle: "You probably take most pressure in your stride, with some situations that get to you more than others.",
      low: "You are likely to feel stress, worry, and frustration more strongly, and to notice when something is wrong.",
    },
    strengths: {
      high: "Keeping a steady head in a crisis, and helping others stay calm.",
      low: "Sensing risks early, caring deeply about the work, and noticing how others feel.",
    },
    watch: {
      high: "Underestimating risks, or seeming unconcerned when others are worried.",
      low: "Stress building up without anyone knowing, including you.",
    },
    questions: [
      "What tends to unsettle you at work, and what helps you get back on an even keel?",
      "How do the people around you know when you are under pressure?",
    ],
  },
  {
    id: "openness",
    name: "Intellect and imagination",
    low: "Practical",
    high: "Imaginative",
    summary: "How much you are drawn to ideas, imagination, and abstract thinking. Often called openness.",
    bands: {
      high: "You are likely to enjoy ideas and abstract thinking, use your imagination, and look for new ways of doing things.",
      middle: "You probably enjoy new ideas when they are useful, and value proven approaches too.",
      low: "You are likely to be practical and concrete, and to prefer approaches that have been shown to work.",
    },
    strengths: {
      high: "Generating ideas, making connections, and imagining what could be.",
      low: "Staying grounded, focusing on what works, and getting things finished.",
    },
    watch: {
      high: "Chasing new ideas at the expense of finishing, or losing people in abstractions.",
      low: "Dismissing new ideas too quickly.",
    },
    questions: [
      "When did a new idea last change how you work? Where did it come from?",
      "Who around you thinks very differently from you, and what could you learn from them?",
    ],
  },
];

// [text, trait, keying] in the published order. A "-" item counts in reverse.
const ITEMS = [
  ["I am the life of the party.", "extraversion", "+"],
  ["I feel little concern for others.", "agreeableness", "-"],
  ["I am always prepared.", "conscientiousness", "+"],
  ["I get stressed out easily.", "stability", "-"],
  ["I have a rich vocabulary.", "openness", "+"],
  ["I don't talk a lot.", "extraversion", "-"],
  ["I am interested in people.", "agreeableness", "+"],
  ["I leave my belongings around.", "conscientiousness", "-"],
  ["I am relaxed most of the time.", "stability", "+"],
  ["I have difficulty understanding abstract ideas.", "openness", "-"],
  ["I feel comfortable around people.", "extraversion", "+"],
  ["I insult people.", "agreeableness", "-"],
  ["I pay attention to details.", "conscientiousness", "+"],
  ["I worry about things.", "stability", "-"],
  ["I have a vivid imagination.", "openness", "+"],
  ["I keep in the background.", "extraversion", "-"],
  ["I sympathise with others' feelings.", "agreeableness", "+"],
  ["I make a mess of things.", "conscientiousness", "-"],
  ["I seldom feel blue.", "stability", "+"],
  ["I am not interested in abstract ideas.", "openness", "-"],
  ["I start conversations.", "extraversion", "+"],
  ["I am not interested in other people's problems.", "agreeableness", "-"],
  ["I get chores done right away.", "conscientiousness", "+"],
  ["I am easily disturbed.", "stability", "-"],
  ["I have excellent ideas.", "openness", "+"],
  ["I have little to say.", "extraversion", "-"],
  ["I have a soft heart.", "agreeableness", "+"],
  ["I often forget to put things back in their proper place.", "conscientiousness", "-"],
  ["I get upset easily.", "stability", "-"],
  ["I do not have a good imagination.", "openness", "-"],
  ["I talk to a lot of different people at parties.", "extraversion", "+"],
  ["I am not really interested in others.", "agreeableness", "-"],
  ["I like order.", "conscientiousness", "+"],
  ["I change my mood a lot.", "stability", "-"],
  ["I am quick to understand things.", "openness", "+"],
  ["I don't like to draw attention to myself.", "extraversion", "-"],
  ["I take time out for others.", "agreeableness", "+"],
  ["I shirk my duties.", "conscientiousness", "-"],
  ["I have frequent mood swings.", "stability", "-"],
  ["I use difficult words.", "openness", "+"],
  ["I don't mind being the centre of attention.", "extraversion", "+"],
  ["I feel others' emotions.", "agreeableness", "+"],
  ["I follow a schedule.", "conscientiousness", "+"],
  ["I get irritated easily.", "stability", "-"],
  ["I spend time reflecting on things.", "openness", "+"],
  ["I am quiet around strangers.", "extraversion", "-"],
  ["I make people feel at ease.", "agreeableness", "+"],
  ["I am exacting in my work.", "conscientiousness", "+"],
  ["I often feel blue.", "stability", "-"],
  ["I am full of ideas.", "openness", "+"],
];

export const QUESTIONS = ITEMS.map(([text, trait, key], i) => ({ id: i + 1, text, trait, reverse: key === "-" }));

export const SCALE = ["Very inaccurate", "Moderately inaccurate", "Neither accurate nor inaccurate", "Moderately accurate", "Very accurate"];

// Without norms for comparison, scores are read against the scale itself:
// below 2.5 leans to the low end, 3.5 and above to the high end.
export const LOW_BELOW = 2.5;
export const HIGH_FROM = 3.5;

export function effectiveScore(question, answer) {
  return question.reverse ? 6 - answer : answer;
}

const round1 = (n) => Math.round(n * 10) / 10;

export function scoreTest(answers) {
  const scores = {};
  for (const t of TRAITS) {
    const items = QUESTIONS.filter((q) => q.trait === t.id);
    scores[t.id] = round1(items.reduce((sum, q) => sum + effectiveScore(q, answers[q.id - 1]), 0) / items.length);
  }
  return scores;
}

export function band(score) {
  if (score < LOW_BELOW) return "low";
  if (score >= HIGH_FROM) return "high";
  return "middle";
}

export function encodeAnswers(answers) {
  return answers.join("");
}

export function decodeAnswers(str) {
  if (typeof str !== "string") return null;
  if (!new RegExp(`^[1-5]{${QUESTIONS.length}}$`).test(str)) return null;
  return str.split("").map(Number);
}
