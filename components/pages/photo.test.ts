import { describe, expect, it } from "vitest";

import { coverSizes } from "./Photo";

describe("coverSizes", () => {
  it("asks for a wider file when a wide photo fills a taller box", () => {
    expect(coverSizes("(min-width: 960px) 50vw, 100vw", 1.5, 1)).toBe("(min-width: 960px) calc(50vw * 1.5), calc(100vw * 1.5)");
    expect(coverSizes("36px", 1.5, 1)).toBe("calc(36px * 1.5)");
  });

  it("leaves the sizes alone when the box is as wide as the photo, or wider", () => {
    expect(coverSizes("100vw", 1.5, 1.5)).toBe("100vw");
    expect(coverSizes("100vw", 0.67, 1.3)).toBe("100vw");
  });
});
