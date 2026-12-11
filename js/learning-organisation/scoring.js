// Learning organisation survey: 25 statements across the five disciplines
// Peter Senge describes in The Fifth Discipline, five to each, answered from
// 1 (strongly disagree) to 5 (strongly agree). The statements are written for
// this site. Pure functions only, so the scoring can be tested without a
// browser.

export const DIMENSIONS = [
  {
    id: "mastery",
    name: "Personal mastery",
    summary: "Whether you keep a clear picture of what you want to achieve and an honest view of where you are now, and keep learning to close the gap.",
    practices: ["learning-backlog", "one-to-one-coaching", "mentoring", "reflective-questioning"],
    instruments: ["personal-growth-initiative-scale-ii-pgis-ii", "personal-growth-initiative-scale-pgis"],
  },
  {
    id: "models",
    name: "Mental models",
    summary: "Whether you and your team notice the assumptions that shape what you see and do, and test them against evidence.",
    practices: ["reflective-questioning", "experiments", "blameless-post-mortems", "peer-review"],
    instruments: ["curiosity-and-exploration-inventory-cei-ii"],
  },
  {
    id: "vision",
    name: "Shared vision",
    summary: "Whether the team shares a picture of what it is trying to create, and people commit to it rather than only go along with it.",
    practices: ["workshops", "demos", "team-coaching"],
    links: [{ title: "OKRs", url: "/playbooks/okrs/" }],
    instruments: [],
  },
  {
    id: "team",
    name: "Team learning",
    summary: "Whether the team thinks and learns together, so that it knows more than its members do on their own.",
    practices: ["retrospectives", "mobbing", "group-problem-solving", "today-i-learned"],
    links: [{ title: "Team foundations survey", url: "/tools/team-foundations/" }],
    instruments: ["team-learning-and-psychological-safety-survey", "learning-organization-survey"],
  },
  {
    id: "systems",
    name: "Systems thinking",
    summary: "Whether people see how the parts of the work affect each other over time, and look for causes in how the work is set up rather than in single events.",
    practices: ["blameless-post-mortems", "game-days-and-simulations", "work-shadowing", "improvement-blitzes"],
    instruments: [],
  },
];

// The last statement in each set is worded the other way round, so agreeing
// with it lowers the score.
const STATEMENTS = {
  mastery: [
    "I can say clearly what I want to get better at in my work over the next year.",
    "I take an honest look at where my skills are now, even when it is uncomfortable.",
    "I set aside time to practise and learn, not only to deliver.",
    "When I fall short of what I want, I treat it as information rather than failure.",
    "Most of my learning happens only when a course or a deadline forces it.",
  ],
  models: [
    "I can name the assumptions behind my strongest opinions about how work should be done.",
    "When someone disagrees with me, I ask how they see it before I argue my case.",
    "On my team, people say what they think and explain the reasoning behind it.",
    "We test what we believe about our users and our work against evidence.",
    "Once a decision is made here, the thinking behind it is rarely questioned again.",
  ],
  vision: [
    "I can describe in a sentence or two what my team is trying to achieve.",
    "People on my team would describe that aim in much the same way.",
    "The team helped shape that aim. It was not only handed down.",
    "I care about the aim itself, not only about doing my part of it.",
    "Most of us follow the direction because we have to, not because we believe in it.",
  ],
  team: [
    "My team thinks problems through together, not only in separate pieces.",
    "In discussions, people build on each other's ideas rather than defending their own.",
    "We regularly stop to look at how we work, and change it.",
    "What one person learns is soon shared with the rest of the team.",
    "The same problems keep coming back because we do not learn from them.",
  ],
  systems: [
    "When something goes wrong, we look for causes in how the work is set up, not only for who made a mistake.",
    "We think about how a change will affect other teams before we make it.",
    "We notice when a quick fix makes a problem worse later on.",
    "I understand how my team's work connects to the rest of the organisation.",
    "We mostly react to events as they happen, without looking for the patterns behind them.",
  ],
};

export const QUESTIONS = DIMENSIONS.flatMap((d) =>
  STATEMENTS[d.id].map((text, i, all) => ({ dim: d.id, text, reverse: i === all.length - 1 })),
).map((q, i) => ({ id: i + 1, ...q }));

export const SCALE = ["Strongly disagree", "Disagree", "Neither agree nor disagree", "Agree", "Strongly agree"];

export function effectiveScore(question, answer) {
  return question.reverse ? 6 - answer : answer;
}

const round1 = (n) => Math.round(n * 10) / 10;

export function scoreSurvey(answers) {
  const scores = {};
  for (const d of DIMENSIONS) {
    const items = QUESTIONS.map((q, i) => [q, answers[i]]).filter(([q]) => q.dim === d.id);
    scores[d.id] = round1(items.reduce((sum, [q, a]) => sum + effectiveScore(q, a), 0) / items.length);
  }
  return scores;
}

export function lowestStatements(answers, n) {
  return QUESTIONS.map((q, i) => ({ ...q, score: effectiveScore(q, answers[i]) }))
    .sort((a, b) => a.score - b.score || a.id - b.id)
    .slice(0, n);
}

export function weakestDimensions(scores) {
  const min = Math.min(...DIMENSIONS.map((d) => scores[d.id]));
  return DIMENSIONS.filter((d) => scores[d.id] === min).map((d) => d.id);
}

export function encodeAnswers(answers) {
  return answers.join("");
}

export function decodeAnswers(str) {
  if (typeof str !== "string") return null;
  if (!new RegExp(`^[1-5]{${QUESTIONS.length}}$`).test(str)) return null;
  return str.split("").map(Number);
}
