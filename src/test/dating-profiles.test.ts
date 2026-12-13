import { describe, expect, it } from "vitest";
import { MY_PROFILE, PROFILES } from "@/lib/dating-profiles";
import gymPhoto from "@/assets/krystof-gym.jpeg.asset.json";
import adamPhoto from "@/assets/adam.jpeg.asset.json";

describe("Dating profiles", () => {
  it("assigns the gym photo to Kryštof", () => {
    expect(PROFILES.find((profile) => profile.name === "Kryštof")?.photo).toBe(gymPhoto.url);
  });

  it("keeps Adam, 19, with his striped sweater photo as the final match", () => {
    expect(MY_PROFILE.name).toBe("Adam");
    expect(MY_PROFILE.age).toBe(19);
    expect(MY_PROFILE.photo).toBe(adamPhoto.url);
    expect(PROFILES.at(-1)).toBe(MY_PROFILE);
    expect(PROFILES.filter((profile) => profile.me)).toHaveLength(1);
  });

  it("uses all seven other photos for distinct profiles around age 20", () => {
    const others = PROFILES.filter((profile) => !profile.me);
    expect(others).toHaveLength(7);
    expect(new Set(PROFILES.map((profile) => profile.photo)).size).toBe(8);
    for (const profile of others) {
      expect(profile.age).toBeGreaterThanOrEqual(20);
      expect(profile.age).toBeLessThanOrEqual(22);
    }
  });
});