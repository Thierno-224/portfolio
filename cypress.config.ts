import { defineConfig } from 'cypress';
export default defineConfig({
  e2e: { supportFile: false, specPattern: 'cypress/e2e/**/*.cy.ts' },
  viewportWidth: 1366,
  viewportHeight: 850,
  video: false,
});
