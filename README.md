# Default import of a mocked CommonJS package is `undefined` with `viteModuleRunner: false`

This repository reproduces a problem in Vitest. The problem occurs when you
turn off the Vite module runner with `experimental.viteModuleRunner: false`. In
this mode, if a `vi.mock()` factory for a CommonJS package returns `default`,
then the default import of the package is `undefined`. With the default module
runner, the same test passes.

## Steps to reproduce

```sh
npm install
npm test
```

## Expected result

The test passes. The default import `picomatch` is the function that the
`vi.mock()` factory returns as `default`.

## Actual result

The test fails. The default import `picomatch` is `undefined`:

```text
 FAIL  cjs-default.test.js > default import of a mocked CommonJS package is the mocked function
AssertionError: expected undefined to be type of 'function'

Expected: "function"
Received: "undefined"
```

## Control: the default module runner

```sh
npm run test:runner
```

This script runs `vitest run --experimental.viteModuleRunner`. The flag sets
`experimental.viteModuleRunner` to `true`, which is the default value. The same
test passes, and `picomatch("*.js")` returns `"mocked"`.

## Files

- `cjs-default.test.js`: The test. It imports the default export of
  `picomatch`, and it mocks `picomatch` with
  `vi.mock("picomatch", () => ({ default: () => "mocked" }))`. It checks that
  the default import is a function and that the function returns `"mocked"`.
- `vitest.config.js`: The configuration. It sets
  `experimental.viteModuleRunner` to `false`.

`picomatch` 4.0.7 is a CommonJS package. Its `index.js` file ends with
`module.exports = picomatch`.

## Versions tested

I tested on 2026-12-05, on macOS (Apple silicon), with the npm version that
comes with each Node.js version.

| Vitest | Node.js | `npm test` | `npm run test:runner` |
| --- | --- | --- | --- |
| 5.1.2 | 24.21.0 | Fails | Passes |
| 5.1.2 | 26.13.0 | Fails | Passes |
| 5.2.0-beta.1 | 24.21.0 | Fails | Passes |
| 5.2.0-beta.1 | 26.13.0 | Fails | Passes |

To test Vitest 5.2.0-beta.1, run `npm install --no-save vitest@5.2.0-beta.1`
before you run the scripts.

On Vitest 5.1.2, the results are the same with `--pool=threads`
(`npm test -- --pool=threads`).
