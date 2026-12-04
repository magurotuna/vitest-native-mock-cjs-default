// `npm test` turns off the Vite module runner.
// `npm run test:runner` sets VITEST_MODULE_RUNNER=1 and keeps the default module runner.
export default {
  test: {
    experimental: {
      viteModuleRunner: process.env.VITEST_MODULE_RUNNER === "1",
    },
  },
}
