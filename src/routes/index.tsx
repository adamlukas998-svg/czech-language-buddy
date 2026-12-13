import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import confetti from "canvas-confetti";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Máš novou shodu 💘" },
      { name: "description", content: "Swipni a uvidíš, kdo na tebe čeká." },
      { property: "og:title", content: "Máš novou shodu 💘" },
      { property: "og:description", content: "Swipni a uvidíš, kdo na tebe čeká." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

// ===== Nastavení – sem doplníme fotky a texty =====
const MY_NAME = "Ona";
const MY_PHOTO = ""; // sem přijde tvoje fotka
const HIS_PHOTO = ""; // sem přijde jeho fotka
const THANKS = [
  "Než se tě na něco zeptám, chci ti poděkovat.",
  "Děkuju, že mě umíš rozesmát, i když mám blbý den. Že mě posloucháš, že jsi trpělivý a že se s tebou cítím jako doma.",
  "Každá chvíle s tebou je moje nejoblíbenější. 💕",
  "A tak jsem ti napsala dopis…",
];
const ABOUT_ME = [
  "Miluju dlouhé procházky, dobré jídlo a smát se, až mě bolí břicho.",
  "Ráno bez kafe nefunguju, večer bez tebe taky ne. 🙈",
  "Hledám někoho, s kým bude každý obyčejný den trochu kouzelný.",
];

type Profile = { name: string; age: number; bio: string; photo: string; emoji: string; me?: boolean };
const PROFILES: Profile[] = [
  { name: "Kryštof", age: 21, bio: "Posilovna 6× týdně. Proteinový shake je moje láska.", photo: "", emoji: "💪" },
  { name: "Matyáš", age: 20, bio: "Sbírám kryptoměny a sny. Hlavně sny.", photo: "", emoji: "🪙" },
  { name: "Dominik", age: 22, bio: "Hraju na kytaru Wonderwall. Jenom Wonderwall.", photo: "", emoji: "🎸" },
  { name: MY_NAME, age: 0, bio: "Psst… tohle je ta pravá. 😉", photo: MY_PHOTO, emoji: "💖", me: true },
];

type Step = "intro" | "swipe" | "match" | "about" | "thanks" | "letter" | "question" | "sure" | "yes";

function Index() {
  const [step, setStep] = useState<Step>("intro");
  const [idx, setIdx] = useState(0);
  const [hint, setHint] = useState("");

  const onSwipe = (dir: "left" | "right") => {
    const p = PROFILES[idx];
    if (!p) return;
    if (p.me) {
      if (dir === "left") {
        setHint("Hmm, tímhle směrem ne… zkus to znovu 😏");
        return false;
      }
      setStep("match");
      return true;
    }
    if (dir === "right") {
      const lines = ["Opravdu? 🤨 Tohle není ten pravý profil…", "Ehm… zkus to znovu 😤", "Tenhle ne! Hledej dál 😏"];
      setHint(lines[idx % lines.length]!);
      return false;
    }
    setHint("");
    setIdx((i) => i + 1);
    return true;
  };

  const celebrate = () => {
    setStep("yes");
    const end = Date.now() + 4000;
    const colors = ["#ff4d6d", "#ffb3c1", "#ffd166", "#ffffff"];
    (function frame() {
      confetti({ particleCount: 6, angle: 60, spread: 70, origin: { x: 0 }, colors });
      confetti({ particleCount: 6, angle: 120, spread: 70, origin: { x: 1 }, colors });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
    confetti({ particleCount: 200, spread: 120, origin: { y: 0.6 }, colors, shapes: ["circle", "square"] });
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background px-5 py-8">
      {step === "intro" && (
        <Center>
          <div className="animate-floaty text-7xl">🔥</div>
          <h1 className="font-display text-4xl">Máš nové profily!</h1>
          <p className="text-muted-foreground">Swipni doprava, když se ti líbí. Doleva, když ne.</p>
          <BigButton onClick={() => setStep("swipe")}>Začít swipovat</BigButton>
        </Center>
      )}

      {step === "swipe" && (
        <div className="flex w-full max-w-sm flex-col items-center gap-5">
          <div className="font-display text-2xl text-primary">tindr 🔥</div>
          <div className="relative h-[520px] w-full">
            {PROFILES.slice(idx, idx + 2).reverse().map((p, i, arr) => (
              <SwipeCard key={p.name} profile={p} top={i === arr.length - 1} onSwipe={onSwipe} />
            ))}
          </div>
          <p className="h-5 text-center text-sm font-medium text-primary">{hint}</p>
        </div>
      )}

      {step === "match" && (
        <Center>
          <h1 className="animate-pop font-display text-5xl italic text-primary">It's a Match!</h1>
          <div className="animate-pop flex items-center">
            <Avatar profile={{ name: "Ty", age: 0, bio: "", photo: HIS_PHOTO, emoji: "😎" }} className="h-32 w-32 -rotate-6 rounded-full border-4 border-card text-6xl shadow-xl" />
            <div className="z-10 -mx-4 text-4xl">💘</div>
            <Avatar profile={PROFILES[PROFILES.length - 1]!} className="h-32 w-32 rotate-6 rounded-full border-4 border-card text-6xl shadow-xl" />
          </div>
          <p className="text-muted-foreground">Ty a {MY_NAME} jste se navzájem líbili 💞</p>
          <BigButton onClick={() => setStep("about")}>Zobrazit profil</BigButton>
        </Center>
      )}

      {step === "about" && (
        <Center>
          <Avatar profile={PROFILES[PROFILES.length - 1]!} className="h-56 w-full max-w-sm rounded-3xl" />
          <h1 className="font-display text-3xl">Něco málo o mně</h1>
          <ul className="space-y-3 text-left">
            {ABOUT_ME.map((t) => (
              <li key={t} className="rounded-2xl bg-card p-4 shadow-sm">💗 {t}</li>
            ))}
          </ul>
          <BigButton onClick={() => setStep("thanks")}>A teď ta důležitá otázka…</BigButton>
        </Center>
      )}

      {step === "thanks" && (
        <Center>
          <div className="animate-floaty text-6xl">🥰</div>
          {THANKS.map((t, i) => (
            <p key={t} className="animate-pop text-lg" style={{ animationDelay: `${i * 0.6}s` }}>{t}</p>
          ))}
          <BigButton onClick={() => setStep("letter")}>Otevřít dopis 💌</BigButton>
        </Center>
      )}

      {step === "letter" && (
        <Center>
          <p className="text-muted-foreground">Klepni na obálku</p>
          <button aria-label="Otevřít dopis" onClick={() => setStep("question")} className="animate-floaty text-[9rem] leading-none transition active:scale-90">💌</button>
        </Center>
      )}

      {step === "question" && (
        <Center>
          <div className="animate-pop w-full rounded-3xl bg-card p-8 shadow-xl">
            <p className="text-muted-foreground">Milý můj,</p>
            <h1 className="mt-4 font-display text-4xl">Budeš můj kluk?</h1>
            <p className="mt-4 text-right font-display italic text-primary">— {MY_NAME} 💖</p>
          </div>
          <div className="flex w-full gap-3">
            <button onClick={celebrate} className="flex-1 rounded-full bg-love py-4 text-lg font-bold text-primary-foreground shadow-lg transition active:scale-95">Ano 💚</button>
            <button onClick={() => setStep("sure")} className="flex-1 rounded-full bg-muted py-4 text-lg font-bold text-muted-foreground transition active:scale-95">Ne</button>
          </div>
        </Center>
      )}

      {step === "sure" && (
        <Center>
          <div className="text-7xl">🥺</div>
          <h1 className="animate-pop font-display text-4xl">Jsi si opravdu jistý?</h1>
          <p className="text-muted-foreground">Zkus to prosím ještě jednou zvážit…</p>
          <div className="flex w-full gap-3">
            <button onClick={celebrate} className="flex-[2] rounded-full bg-love py-5 text-xl font-bold text-primary-foreground shadow-lg transition active:scale-95">Dobře, ANO! 💚</button>
            <button onClick={() => setStep("question")} className="flex-1 rounded-full bg-muted py-3 text-sm font-medium text-muted-foreground">Ne</button>
          </div>
        </Center>
      )}

      {step === "yes" && (
        <Center>
          <div className="animate-floaty text-8xl">🥳</div>
          <h1 className="animate-pop font-display text-5xl text-primary">JUPÍÍÍ!</h1>
          <p className="text-xl">Takže je to oficiální – jsi můj kluk! 💖</p>
          <p className="text-muted-foreground">Už se nemůžu dočkat všech našich dobrodružství.</p>
          <BigButton onClick={celebrate}>Ještě víc konfet 🎉</BigButton>
        </Center>
      )}
    </main>
  );
}

function Center({ children }: { children: React.ReactNode }) {
  return <div className="flex w-full max-w-sm flex-col items-center gap-6 text-center">{children}</div>;
}

function BigButton({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  return (
    <button onClick={onClick} className="bg-love-gradient w-full rounded-full py-4 text-lg font-bold text-primary-foreground shadow-lg transition active:scale-95">
      {children}
    </button>
  );
}

function Avatar({ profile, className = "" }: { profile: Profile; className?: string }) {
  return profile.photo ? (
    <img src={profile.photo} alt={profile.name} className={`object-cover ${className}`} draggable={false} />
  ) : (
    <div className={`bg-love-gradient flex items-center justify-center text-8xl ${className}`}>{profile.emoji}</div>
  );
}

function SwipeCard({ profile, top, onSwipe }: { profile: Profile; top: boolean; onSwipe: (d: "left" | "right") => boolean | undefined }) {
  const [x, setX] = useState(0);
  const [gone, setGone] = useState(false);
  const start = useRef<number | null>(null);

  const fling = (dir: "left" | "right") => {
    setX(dir === "right" ? 600 : -600);
    setGone(true);
    setTimeout(() => {
      const ok = onSwipe(dir);
      if (ok === false) { setX(0); setGone(false); }
    }, 250);
  };

  const end = () => {
    start.current = null;
    if (x > 100) fling("right");
    else if (x < -100) fling("left");
    else setX(0);
  };

  return (
    <div className="absolute inset-0 flex flex-col">
      <div
        className="relative flex-1 touch-none select-none overflow-hidden rounded-3xl bg-card shadow-xl"
        style={{
          transform: `translateX(${x}px) rotate(${x / 20}deg) scale(${top ? 1 : 0.95})`,
          transition: start.current === null || gone ? "transform .3s ease" : "none",
        }}
        onPointerDown={(e) => { if (!top) return; start.current = e.clientX; (e.target as HTMLElement).setPointerCapture(e.pointerId); }}
        onPointerMove={(e) => { if (start.current !== null) setX(e.clientX - start.current); }}
        onPointerUp={end}
        onPointerCancel={end}
      >
        <Avatar profile={profile} className="absolute inset-0 h-full w-full" />
        <div className="card-overlay absolute inset-0" />
        {x > 30 && <Stamp className="left-5 border-love text-love -rotate-12">LIKE</Stamp>}
        {x < -30 && <Stamp className="right-5 border-nope text-nope rotate-12">NOPE</Stamp>}
        <div className="absolute bottom-0 p-5 text-left text-primary-foreground">
          <h2 className="font-display text-3xl">{profile.name}{profile.age ? `, ${profile.age}` : ""}</h2>
          <p className="opacity-90">{profile.bio}</p>
        </div>
      </div>
      {top && (
        <div className="mt-4 flex justify-center gap-8">
          <button aria-label="Ne" onClick={() => fling("left")} className="h-16 w-16 rounded-full bg-card text-3xl text-nope shadow-lg active:scale-90">✕</button>
          <button aria-label="Líbí se mi" onClick={() => fling("right")} className="h-16 w-16 rounded-full bg-card text-3xl text-love shadow-lg active:scale-90">♥</button>
        </div>
      )}
    </div>
  );
}

function Stamp({ children, className }: { children: React.ReactNode; className: string }) {
  return <div className={`absolute top-8 z-10 rounded-lg border-4 px-3 py-1 text-3xl font-black ${className}`}>{children}</div>;
}
