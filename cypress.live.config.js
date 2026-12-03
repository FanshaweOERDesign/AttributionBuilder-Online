import { defineConfig } from "cypress";

// Read-only checks against the deployed site; CYPRESS_BASE_URL overrides the default.
export default defineConfig({
  e2e: {
    baseUrl: "https://fanshaweoerdesign.github.io/AttributionBuilder-Online/",
    specPattern: "cypress/live/**/*.live.cy.js",
    supportFile: false,
  },
});
