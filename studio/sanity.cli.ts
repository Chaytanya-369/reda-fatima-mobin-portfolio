import { defineCliConfig } from "sanity/cli";

export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID || "a8totkq4",
    dataset: process.env.SANITY_STUDIO_DATASET || "production",
  },
  // Hosted Studio address: https://reda-fatma-mobin.sanity.studio
  studioHost: "reda-fatma-mobin",
  deployment: { appId: "xucp1bqwmffmw1lvibyoli50" },
});
