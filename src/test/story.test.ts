import { describe, expect, it } from "vitest";
import { ASK_LINES, ENVELOPE_HINTS, ENVELOPE_TAPS, PROMISE_BROKEN, QUESTION, QUESTION_GREETING, envelopeOpens, envelopeScale, isScratchedEnough } from "@/lib/story";

describe("Story", () => {
  it("asks Vencík to be my boyfriend", () => {
    expect(`${QUESTION_GREETING} ${QUESTION}`).toBe("Milý Vencíku, budeš můj boyfriend?");
  });

  it("says he breaks the no-dating-apps promise and swipes one last time", () => {
    const text = PROMISE_BROKEN.join(" ");
    expect(text).toContain("na datovací aplikace už nikdy nepůjdeme");
    expect(text).toContain("dneska porušíš");
    expect(text).toContain("naposled si zaswipuješ");
  });

  it("starts the ask with wanting to ask one question", () => {
    expect(ASK_LINES[0]).toBe("Chtěl bych se tě zeptat na jednu otázku.");
    expect(ASK_LINES.length).toBeGreaterThan(2);
  });

  it("needs several taps on the envelope, growing each time, before it opens", () => {
    expect(ENVELOPE_TAPS).toBeGreaterThanOrEqual(3);
    expect(ENVELOPE_HINTS).toHaveLength(ENVELOPE_TAPS);
    for (let taps = 0; taps < ENVELOPE_TAPS; taps++) {
      expect(envelopeOpens(taps)).toBe(false);
      if (taps > 0) expect(envelopeScale(taps)).toBeGreaterThan(envelopeScale(taps - 1));
    }
    expect(envelopeOpens(ENVELOPE_TAPS)).toBe(true);
  });

  it("reveals the question only after half the paper is scratched", () => {
    expect(isScratchedEnough(0.2)).toBe(false);
    expect(isScratchedEnough(0.5)).toBe(true);
  });
});
