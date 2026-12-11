// Team surveys for /tools/team-foundations/, stored in Netlify Blobs. The
// routes and rules are in lib/team-survey-api.js.
import { getStore } from "@netlify/blobs";
import { createHandler } from "../../lib/team-survey-api.js";

export default async (req) => createHandler(getStore({ name: "team-surveys", consistency: "strong" }))(req);

export const config = { path: ["/api/team-surveys", "/api/team-surveys/*"] };
