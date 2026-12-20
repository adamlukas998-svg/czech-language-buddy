import { describe, expect, it } from "vitest";
import { HIS_MATCH_PHOTO, MY_MATCH_PHOTO, MY_PROFILE, PROFILES } from "@/lib/dating-profiles";
import gymPhoto from "@/assets/krystof-gym.jpeg.asset.json";
import adamPhoto from "@/assets/adam.jpeg.asset.json";
import adamSuitPhoto from "@/assets/adam-suit.jpeg.asset.json";
import boyfriendSeaPhoto from "@/assets/boyfriend-sea.png.asset.json";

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

  it("mentions guitar and a dog in my swipe bio without the breed, and shifts my photo so my face shows", () => {
    expect(MY_PROFILE.bio).toBe("Hraju na kytaru a doma mám psa. 🎸🐶");
    expect(MY_PROFILE.bio).not.toMatch(/maltéz/i);
    expect(MY_PROFILE.bio).not.toMatch("celý život");
    expect(MY_PROFILE.objectPosition).toBe("center 0%");
  });

  it("shows my suit photo on the right and his sea photo on the left of the match screen", () => {
    expect(MY_MATCH_PHOTO).toBe(adamSuitPhoto.url);
    expect(HIS_MATCH_PHOTO).toBe(boyfriendSeaPhoto.url);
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