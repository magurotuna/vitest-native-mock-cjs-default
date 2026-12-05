// picomatch 4.0.7 is a CommonJS package: its index.js file sets `module.exports = picomatch`.
import picomatch from "picomatch"
import { expect, test, vi } from "vitest"

vi.mock("picomatch", () => ({ default: () => "mocked" }))

test("default import of a mocked CommonJS package is the mocked function", () => {
  expect(picomatch).toBeTypeOf("function")
  expect(picomatch("*.js")).toBe("mocked")
})
