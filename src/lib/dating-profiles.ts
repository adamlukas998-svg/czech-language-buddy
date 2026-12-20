import adamPhoto from "@/assets/adam-mirror.jpg.asset.json";
import adamBarcelonaPhoto from "@/assets/adam-barcelona.jpg.asset.json";
import krystofPhoto from "@/assets/krystof-gym.jpeg.asset.json";
import matyasPhoto from "@/assets/matyas.jpeg.asset.json";
import dominikPhoto from "@/assets/dominik.jpeg.asset.json";
import tomasPhoto from "@/assets/tomas.jpeg.asset.json";
import filipPhoto from "@/assets/filip.jpeg.asset.json";
import davidPhoto from "@/assets/david.jpeg.asset.json";
import vojtaPhoto from "@/assets/vojta.jpeg.asset.json";
import adamSuitPhoto from "@/assets/adam-suit.jpeg.asset.json";
import boyfriendSeaPhoto from "@/assets/boyfriend-sea.png.asset.json";

export type Profile = { name: string; age: number; bio: string; photo: string; emoji: string; me?: boolean; objectPosition?: string };

export const WRONG_PROFILE_REACTIONS: Record<string, string> = {
  Kryštof: "Posilovna 6× týdně a jeho pravá láska je proteinový shake? Na tebe by zbyl maximálně rest day. 😒",
  Matyáš: "Sbírá kryptoměny a sny? To zní jako vztah, ve kterém budeš investovat jen ty. 📉🤨",
  Dominik: "Odepisuje po 3–5 dnech, protože nemá čas? To nechceš kluka, ale zákaznickou podporu. 🙄",
  Tomáš: "Výlet z gauče do ledničky? S tímhle dobrodruhem bys poznal maximálně kuchyň. 🛋️😏",
  Filip: "Ještě jeden díl od půlnoci? Rande s tebou by odložil na další sérii. 📺🙄",
  David: "Víc selfíček než volného místa? Na společnou fotku už nezbude paměť. 🤳🤨",
  Vojta: "Ani hranolku by ti nedal? Takový vztah by byl bez přílohy i bez budoucnosti. 🍟😤",
};

export function wrongProfileReaction(profile: Profile): string | null {
  return profile.me ? null : WRONG_PROFILE_REACTIONS[profile.name] ?? "Tenhle ne! Hledej dál. 🤨";
}

export const SWIPE_RESTART_INDEX = 0;

export const MY_NAME = "Adam";
export const MY_PROFILE: Profile = {
  name: "Adam (Petr, Lukáš)",
  age: 19,
  bio: "Hraju na kytaru, baví mě chemie a mám psa. Miluju POP a dobré jídlo (hlavně sushi). 😜",
  photo: adamPhoto.url,
  emoji: "💖",
  me: true,
  objectPosition: "center 50%",
};

// Fotky na obrazovce "It's a Match!": moje v obleku, jeho u moře.
export const MY_MATCH_PHOTO = adamSuitPhoto.url;
export const HIS_MATCH_PHOTO = boyfriendSeaPhoto.url;
export const MY_ABOUT_PROFILE: Profile = { ...MY_PROFILE, photo: adamBarcelonaPhoto.url, objectPosition: "center 45%" };

export const ABOUT_ME = [
  "Jsem Adam, je mi 19 a pocházím z Moravy.",
  "Doma mám fenku Miu. Je malá, ale v mém srdci má velké místo. 🐶",
  "Hraju na kytaru. Třeba ti jednou zahraju něco jen pro tebe. (NEUMIM SKLÁDAT PODOTÝKÁM..) 🎸",
  "Hledám někoho, s kým můžu strávit zbytek života. A přál bych si, abys to byl ty. 💖",
];

export const PROFILES: Profile[] = [
  { name: "Kryštof", age: 21, bio: "Posilovna 6× týdně. Proteinový shake je moje láska.", photo: krystofPhoto.url, emoji: "💪" },
  { name: "Matyáš", age: 20, bio: "Sbírám kryptoměny a sny. Hlavně sny.", photo: matyasPhoto.url, emoji: "🪙" },
  { name: "Dominik", age: 22, bio: "Kafe, tenisky a procházky po městě. Na zprávy odepisuju po 3-5 dnech, nemám moc čas..", photo: dominikPhoto.url, emoji: "☕" },
  { name: "Tomáš", age: 20, bio: "Mám rád výlety. Hlavně ty z gauče do ledničky.", photo: tomasPhoto.url, emoji: "🧭" },
  { name: "Filip", age: 21, bio: "Ještě jeden díl a jdu spát. Říkám to už od půlnoci.", photo: filipPhoto.url, emoji: "🍿" },
  { name: "David", age: 20, bio: "V mobilu mám víc selfíček, než volného místa.", photo: davidPhoto.url, emoji: "📸" },
  { name: "Vojta", age: 22, bio: "Hledám někoho, kdo mi nebude krást hranolky. Takže asi nikoho...?!? 🤨", photo: vojtaPhoto.url, emoji: "🍟" },
  MY_PROFILE,
];