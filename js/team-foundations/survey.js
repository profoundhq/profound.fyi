// Team foundations survey: 24 statements, four for each of six foundations
// of an effective team, answered from 1 (strongly disagree) to 5 (strongly
// agree). The foundations merge two models: Patrick Lencioni's five
// dysfunctions of a team, turned round to describe what a cohesive team
// does, and the five dynamics from Google's Project Aristotle research. The
// statements are original to this site, not either source's own assessment.
// Pure functions only, so the scoring can be tested without a browser, and
// the Netlify Function can validate with the same rules the page uses.

// From the base up: each foundation builds on the ones before it, so
// psychological safety comes first and results sit on top. Both models put
// safety (Lencioni's trust) at the base.
export const FOUNDATIONS = [
  {
    id: "safety",
    name: "Psychological safety",
    summary: "Whether people can admit mistakes, ask for help, and take risks without fear of how it looks.",
    links: [
      { title: "Asking for help", url: "/continuous-learning/asking-for-help/" },
      { title: "Blameless post-mortems", url: "/continuous-learning/blameless-post-mortems/" },
      { title: "Team health checks", url: "/continuous-learning/team-health-checks/" },
      { title: "Communication styles self-assessment", url: "/tools/communication-styles/" },
      { title: "Team learning and psychological safety survey, to measure safety in more depth", url: "/tools/instruments/team-learning-and-psychological-safety-survey/" },
    ],
    ideas: [
      "Have the team lead go first in admitting a mistake or a gap in their knowledge, so others see it is safe.",
      "When someone brings bad news or a mistake, respond with curiosity and thanks before anything else.",
      "Ask each person to share a little of their history and how they like to work, for example with the communication styles self-assessment.",
    ],
  },
  {
    id: "conflict",
    name: "Healthy conflict",
    summary: "Whether the team debates ideas openly and gets the difficult issues on the table, rather than keeping an artificial peace.",
    links: [
      { title: "Retrospectives", url: "/continuous-learning/retrospectives/" },
      { title: "Group problem-solving", url: "/continuous-learning/group-problem-solving/" },
      { title: "Giving and receiving feedback", url: "/continuous-learning/giving-and-receiving-feedback/" },
      { title: "Team coaching", url: "/continuous-learning/team-coaching/" },
    ],
    ideas: [
      "Name one person in each meeting to draw out disagreements that are being avoided, and thank people when they raise one.",
      "Agree as a team what good debate looks like here, and what crosses the line into personal attack.",
      "When a discussion gets uncomfortable, say out loud that the tension is useful and the discussion should carry on.",
    ],
  },
  {
    id: "clarity",
    name: "Clarity and commitment",
    summary: "Whether roles, plans, and goals are clear, and decisions get made and have the whole team behind them.",
    links: [
      { title: "Run an inception, from the Enabling Teams playbook", url: "/playbooks/enabling-teams/run-an-inception/" },
      { title: "The OKRs playbook", url: "/playbooks/okrs/" },
      { title: "Workshops", url: "/continuous-learning/workshops/" },
    ],
    ideas: [
      "End every meeting by saying back what was decided, who will do what, and what each person will tell others.",
      "Write down the team's goals and who owns what, and keep them where everyone can see them.",
      "Set a deadline for each decision and stick to it, even if some information is missing.",
    ],
  },
  {
    id: "dependability",
    name: "Dependability and accountability",
    summary: "Whether people do what they say they will, and hold each other to account when work or behaviour lets the team down.",
    links: [
      { title: "Giving and receiving feedback", url: "/continuous-learning/giving-and-receiving-feedback/" },
      { title: "Peer review", url: "/continuous-learning/peer-review/" },
      { title: "Retrospectives", url: "/continuous-learning/retrospectives/" },
    ],
    ideas: [
      "Agree the standards of work and behaviour you expect from each other, and write them down.",
      "Review progress against commitments together, briefly and often, so slipping is visible early.",
      "Practise giving each other direct, kind feedback on small things, so it is normal before something big comes up.",
    ],
  },
  {
    id: "meaning",
    name: "Meaning",
    summary: "Whether the work matters to the people doing it.",
    links: [
      { title: "1-1 coaching", url: "/continuous-learning/one-to-one-coaching/" },
      { title: "Mentoring", url: "/continuous-learning/mentoring/" },
      { title: "Hack days", url: "/continuous-learning/hack-days/" },
      { title: "The Jobs to Be Done playbook", url: "/playbooks/jobs-to-be-done/" },
    ],
    ideas: [
      "Talk one to one about what each person wants from their work, and match work to it where you can.",
      "When planning work, say why it matters and who it is for, not only what it is.",
      "Notice and name the parts of the work people find most worthwhile, and protect time for them.",
    ],
  },
  {
    id: "impact",
    name: "Impact and results",
    summary: "Whether the team can see its work making a difference, and puts its shared goals ahead of individual status.",
    links: [
      { title: "Demos", url: "/continuous-learning/demos/" },
      { title: "Experiments", url: "/continuous-learning/experiments/" },
      { title: "The OKRs playbook", url: "/playbooks/okrs/" },
      { title: "The Jobs to Be Done playbook", url: "/playbooks/jobs-to-be-done/" },
    ],
    ideas: [
      "Make the team's results visible, in one place, and review them together on a regular rhythm.",
      "Hear directly from the people your work is for, and share what they say with the whole team.",
      "Tie recognition to the team's outcomes rather than to how busy or visible any one person was.",
    ],
  },
];

const STATEMENTS = {
  safety: [
    "People on this team admit their mistakes openly.",
    "Team members ask each other for help without worrying how it looks.",
    "Someone here could try a new approach and fail without it harming how they are seen.",
    "People say so when someone else knows more about something than they do.",
  ],
  conflict: [
    "We disagree openly about ideas, and the debate stays about the work, not the person.",
    "In our meetings, the most important and difficult issues get discussed.",
    "People raise concerns in the meeting rather than in private conversations afterwards.",
    "People on this team push back on each other's ideas when they disagree.",
  ],
  clarity: [
    "Everyone on the team could say what our priorities are right now.",
    "Each person knows what they are responsible for and what others expect of them.",
    "We leave meetings knowing what we decided and who will do what.",
    "Once a decision is made, everyone backs it, including the people who argued against it.",
  ],
  dependability: [
    "When team members say they will do something, they do it, on time and to the standard we expect.",
    "Team members tell each other when someone's work or behaviour is letting the team down.",
    "We hold each other to the standards we agreed without waiting for a manager to step in.",
    "When someone on the team does not deliver, it gets noticed and dealt with.",
  ],
  meaning: [
    "The work I do on this team matters to me personally.",
    "People on this team find their work worthwhile, not just something to get done.",
    "I can see how my work connects to things I care about.",
    "Team members get to spend time on work that uses their strengths.",
  ],
  impact: [
    "Team members put the team's goals ahead of their own status or their department's interests.",
    "We review our results together regularly and change course when they fall short.",
    "We can see how our work makes a difference to the people it is for.",
    "When the team misses a goal, everyone treats it as their problem, not someone else's.",
  ],
};

export const QUESTIONS = FOUNDATIONS.flatMap((d) => STATEMENTS[d.id].map((text) => ({ dim: d.id, text })))
  .map((q, i) => ({ id: i + 1, ...q }));

export const SCALE = ["Strongly disagree", "Disagree", "Neither agree nor disagree", "Agree", "Strongly agree"];

// A team's results stay hidden until this many people have answered, so no
// one's answers can be picked out.
export const MIN_RESPONSES = 3;

// Scores below this are a foundation that needs work. Scores from here up to
// STRONG are worth watching.
export const NEEDS_WORK = 3.5;
export const STRONG = 4;

// People who see a foundation very differently (a standard deviation of a
// whole point or more) are worth talking about, whatever the average.
export const WIDE_SPREAD = 1;

const round1 = (n) => Math.round(n * 10) / 10;
const mean = (values) => values.reduce((sum, v) => sum + v, 0) / values.length;

function standardDeviation(values) {
  const m = mean(values);
  return Math.sqrt(mean(values.map((v) => (v - m) ** 2)));
}

export function band(score) {
  if (score < NEEDS_WORK) return "needs-work";
  if (score < STRONG) return "watch";
  return "strong";
}

export const BAND_LABELS = { "needs-work": "Needs work", watch: "Worth watching", strong: "A strength" };

// One person's scores: the average of each foundation's statements.
export function scoreResponse(answers) {
  const scores = {};
  for (const d of FOUNDATIONS) {
    scores[d.id] = round1(mean(QUESTIONS.filter((q) => q.dim === d.id).map((q) => answers[q.id - 1])));
  }
  return scores;
}

// Where to start. The model says to work from the bottom of the pyramid, so
// this is the first foundation, from trust upwards, that needs work. If none
// does, it is the lowest score, and the earliest of any tie.
export function focusArea(scores) {
  const first = FOUNDATIONS.find((d) => band(scores[d.id]) === "needs-work");
  if (first) return { id: first.id, needsWork: true };
  const lowest = FOUNDATIONS.reduce((low, d) => (scores[d.id] < scores[low.id] ? d : low));
  return { id: lowest.id, needsWork: false };
}

// A team's results from everyone's answers. Only averages, ranges, and
// counts, never one person's answers.
export function summariseTeam(responses) {
  const people = responses.map(scoreResponse);
  const foundations = {};
  for (const d of FOUNDATIONS) {
    const values = people.map((p) => p[d.id]);
    const score = round1(mean(values));
    const spread = round1(standardDeviation(values));
    foundations[d.id] = {
      score,
      band: band(score),
      low: Math.min(...values),
      high: Math.max(...values),
      spread,
      divided: spread >= WIDE_SPREAD,
    };
  }
  const statements = QUESTIONS.map((q) => {
    const values = responses.map((r) => r[q.id - 1]);
    const counts = SCALE.map((_, i) => values.filter((v) => v === i + 1).length);
    return { id: q.id, dim: q.dim, text: q.text, score: round1(mean(values)), spread: round1(standardDeviation(values)), counts };
  });
  const scores = Object.fromEntries(FOUNDATIONS.map((d) => [d.id, foundations[d.id].score]));
  return { count: responses.length, foundations, statements, focus: focusArea(scores) };
}

// The statements the team scored lowest, lowest first.
export function lowestStatements(summary, n) {
  return [...summary.statements].sort((a, b) => a.score - b.score || a.id - b.id).slice(0, n);
}

// The statements people disagree about most, widest spread first. Only those
// with a wide spread count.
export function dividedStatements(summary, n) {
  return summary.statements
    .filter((s) => s.spread >= WIDE_SPREAD)
    .sort((a, b) => b.spread - a.spread || a.id - b.id)
    .slice(0, n);
}

export function encodeAnswers(answers) {
  return answers.join("");
}

export function decodeAnswers(str) {
  if (typeof str !== "string") return null;
  if (!new RegExp(`^[1-5]{${QUESTIONS.length}}$`).test(str)) return null;
  return str.split("").map(Number);
}
