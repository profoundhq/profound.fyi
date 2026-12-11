// The four communication styles: how each sees itself, how others can
// flex towards it, and what a team without it can miss. Shared by the
// self-assessment (app.js) and the team map (team.js).

export const STYLE_ORDER = ["Socialiser", "Relater", "Director", "Thinker"];

export const STYLE_COPY = {
  Socialiser: {
    missing: "energy, enthusiasm, and someone who keeps people engaged",
    display: "Promoter/Socialiser",
    portrait: "Outgoing, enthusiastic, energised by people and possibilities.",
    selfBestAt: "Generating ideas, building rapport quickly, painting a vision that pulls people in.",
    selfPrefer: "Conversation, recognition, and room to think out loud. People who match your energy, let you brainstorm, and remember the social side of the work.",
    bestAt: "Generating excitement, building rapport quickly, painting a vision.",
    flexToward: "When working with a Promoter/Socialiser, allow time for stories and social warmth before driving to the task. Recognise their contribution out loud."
  },
  Relater: {
    missing: "attention to how people feel, and whether everyone is really on board",
    display: "Supporter/Relater",
    portrait: "Warm, steady, attentive to feelings and group harmony.",
    selfBestAt: "Listening carefully, building trust, holding the team together when things get hard.",
    selfPrefer: "A steady pace and time to think before deciding. People who lead with relationships, recognise effort, and avoid pushing for fast decisions.",
    bestAt: "Listening, supporting others, holding the team together under pressure.",
    flexToward: "When working with a Supporter/Relater, slow down and signal that you care about the people involved, not just the outcome. Avoid pushing for fast decisions."
  },
  Director: {
    missing: "pace, decisions, and someone pushing for results",
    display: "Controller/Director",
    portrait: "Decisive, results-focused, comfortable taking charge.",
    selfBestAt: "Cutting through ambiguity, holding the line on outcomes, moving fast, delegating clearly.",
    selfPrefer: "Brevity and clarity. Options rather than open questions. People who get to the point and let you lead.",
    bestAt: "Cutting through ambiguity, holding the line on outcomes, moving fast.",
    flexToward: "When working with a Controller/Director, be brief, be clear, and lead with results. Skip the small talk — bring options, not open questions."
  },
  Thinker: {
    missing: "careful analysis, checking the detail, and questioning assumptions",
    display: "Analyser/Thinker",
    portrait: "Analytical, precise, motivated by accuracy and quality.",
    selfBestAt: "Structuring complex problems, spotting flaws, planning thoroughly, building things that hold up.",
    selfPrefer: "Evidence and time to digest. Space to think things through on your own. People who respect detail and don't rush you into decisions.",
    bestAt: "Spotting flaws, structuring complex problems, building things that hold up.",
    flexToward: "When working with an Analyser/Thinker, bring evidence, give them time to digest, and respect their need for detail. Don't rush them into a decision."
  }
};
