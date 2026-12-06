import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

/**
 * Calculator figures (salaries, rent, deductions, results) must never leave
 * the visitor's browser: no network calls, server code, CMS client, storage,
 * cookies or URL parameters in the tax modules or the calculator components.
 * This test fails if any of them appears.
 */
const ROOT = join(__dirname, "..", "..");
const FILES = [
  ...readdirSync(join(ROOT, "lib/tax")).filter((f) => f.endsWith(".ts") && !f.endsWith(".test.ts")).map((f) => join(ROOT, "lib/tax", f)),
  ...readdirSync(join(ROOT, "components/tools")).filter((f) => f.endsWith(".tsx")).map((f) => join(ROOT, "components/tools", f)),
];

const FORBIDDEN: [string, RegExp][] = [
  ["fetch", /\bfetch\s*\(/],
  ["XMLHttpRequest", /XMLHttpRequest/],
  ["sendBeacon", /sendBeacon/],
  ["Payload", /from ["'](payload|@payload-config)/],
  ["server code", /from ["']next\/(server|headers)["']|["']use server["']|server-only/],
  ["localStorage", /localStorage/],
  ["sessionStorage", /sessionStorage/],
  ["IndexedDB", /indexedDB/],
  ["cookies", /document\.cookie/],
  ["URL parameters", /useSearchParams|searchParams|history\.(push|replace)State|router\.(push|replace)\(/],
  ["console logging", /console\.(log|info|warn|error)/],
];

describe("calculators keep figures on the device", () => {
  it("covers the tax modules and the calculator components", () => {
    expect(FILES.length).toBeGreaterThanOrEqual(4);
  });

  for (const file of FILES) {
    it(`${file.slice(ROOT.length + 1)} has no network, storage, server or URL code`, () => {
      const source = readFileSync(file, "utf8");
      for (const [name, pattern] of FORBIDDEN) expect(pattern.test(source), `${name} found`).toBe(false);
    });
  }

  it("sends analytics with the tool name only", () => {
    for (const file of FILES.filter((f) => f.includes("components/tools"))) {
      const calls = readFileSync(file, "utf8").match(/track\([^)]*\)/g) ?? [];
      for (const call of calls) expect(call).toMatch(/^track\(EVENTS\.toolUsed, \{ tool: "[a-z-]+" \}\)$/);
    }
  });
});
