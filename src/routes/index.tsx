import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
import {
  ASK_LINES, DEAR, ENVELOPE_HINTS, FUTURE_PROMISES, HIS_NICKNAME, PROMISE_BROKEN, QUESTION, QUESTION_GREETING, THANKS,
  envelopeOpens, envelopeScale, isScratchedEnough,
} from "@/lib/story";
import { ABOUT_ME, HIS_MATCH_PHOTO, MY_ABOUT_PROFILE, MY_MATCH_PHOTO, MY_NAME, MY_PROFILE, PROFILES, SWIPE_RESTART_INDEX, wrongProfileReaction, type Profile } from "@/lib/dating-profiles";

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

type Step = "dear" | "promise" | "intro" | "swipe" | "wrong" | "match" | "about" | "thanks" | "promises" | "ask" | "letter" | "question" | "sure" | "yes" | "gift";

function Index() {
  const [step, setStep] = useState<Step>("dear");
  const [askShown, setAskShown] = useState(1);
  const [taps, setTaps] = useState(0);
  const [revealed, setRevealed] = useState(false);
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
      setHint("");
      setStep("wrong");
      return true;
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
    <main className="flex min-h-screen flex-col items-center overflow-y-auto bg-background px-5 py-8">
      {step === "dear" && (
        <Center>
          <div className="animate-floaty text-6xl">💌</div>
          <h1 className="font-display text-4xl">Milý {HIS_NICKNAME},</h1>
          {DEAR.map((t, i) => (
            <p key={t} className="animate-pop text-lg" style={{ animationDelay: `${0.3 + i * 0.6}s` }}>{t}</p>
          ))}
          <BigButton onClick={() => setStep("promise")}>Pokračovat</BigButton>
        </Center>
      )}

      {step === "promise" && (
        <Center>
          <div className="animate-floaty text-6xl">🤫</div>
          {PROMISE_BROKEN.map((t, i) => (
            <p key={t} className={`animate-pop ${i === 0 ? "text-lg" : "font-display text-2xl"}`} style={{ animationDelay: `${i * 0.9}s` }}>{t}</p>
          ))}
          <BigButton onClick={() => setStep("intro")}>Sure....</BigButton>
        </Center>
      )}

      {step === "intro" && (
        <Center>
          <div className="animate-floaty text-7xl">🔥</div>
          <h1 className="font-display text-4xl">Máš nové profily!</h1>
          <p className="text-muted-foreground">Swipni doprava, když se ti líbí. Doleva, když ne.<br />Dobře si rozmysli, koho kam posuneš...</p>
          <BigButton onClick={() => setStep("swipe")}>Začít swipovat</BigButton>
        </Center>
      )}

      {step === "swipe" && (
        <div className="my-auto flex w-full max-w-sm flex-col items-center gap-5">
          <div className="font-display text-2xl text-primary">&quot;tindr 🔥&quot;</div>
          <div className="relative h-[520px] w-full">
            {PROFILES.slice(idx, idx + 2).reverse().map((p, i, arr) => (
              <SwipeCard key={p.name} profile={p} top={i === arr.length - 1} onSwipe={onSwipe} />
            ))}
          </div>
          <p className="h-5 text-center text-sm font-medium text-primary">{hint}</p>
        </div>
      )}

      {step === "wrong" && (
        <Center>
          <div className="text-6xl">🤨</div>
          <h1 className="font-display text-3xl">{PROFILES[idx]?.name}? Vážně?</h1>
          <p className="text-lg">{PROFILES[idx] ? wrongProfileReaction(PROFILES[idx]) : ""}</p>
          <BigButton onClick={() => { setIdx(SWIPE_RESTART_INDEX); setHint(""); setStep("swipe"); }}>Zpět</BigButton>
        </Center>
      )}

      {step === "match" && (
        <Center>
          <h1 className="animate-pop font-display text-5xl italic text-primary">It's a Match!</h1>
          <div className="animate-pop flex items-center">
            <Avatar profile={{ name: "Ty", age: 0, bio: "", photo: HIS_MATCH_PHOTO, emoji: "😎" }} className="h-32 w-32 -rotate-6 rounded-full border-4 border-card text-6xl shadow-xl" />
            <div className="z-10 -mx-4 text-4xl">💘</div>
            <Avatar profile={{ name: MY_NAME, age: MY_PROFILE.age, bio: "", photo: MY_MATCH_PHOTO, emoji: MY_PROFILE.emoji }} className="h-32 w-32 rotate-6 rounded-full border-4 border-card text-6xl shadow-xl" />
          </div>
          <p className="text-muted-foreground">Ty a {MY_NAME} jste se navzájem líbili 💞</p>
          <BigButton onClick={() => setStep("about")}>Zobrazit profil</BigButton>
        </Center>
      )}

      {step === "about" && (
        <Center>
          <Avatar profile={MY_ABOUT_PROFILE} className="h-72 w-full max-w-sm rounded-3xl" />
          <h1 className="font-display text-3xl">Takže...</h1>
          <ul className="space-y-3 text-left">
            {ABOUT_ME.map((t) => (
              <li key={t} className="rounded-2xl bg-card p-4 shadow-sm">💗 {t}</li>
            ))}
          </ul>
          <BigButton onClick={() => setStep("thanks")}>Jo tohoto twinka beru...</BigButton>
        </Center>
      )}

      {step === "thanks" && (
        <Center>
          <div className="animate-floaty text-6xl">🥰</div>
          {THANKS.map((t, i) => (
            <p key={t} className={`animate-pop ${i === 0 ? "font-display text-2xl" : "text-lg"}`} style={{ animationDelay: `${i * 0.6}s` }}>{t}</p>
          ))}
          <BigButton onClick={() => setStep("promises")}>...</BigButton>
        </Center>
      )}

      {step === "promises" && (
        <Center>
          <div className="animate-floaty text-6xl">🤞</div>
          <h1 className="font-display text-3xl">Doufám a manifestuju..</h1>
          <ul className="w-full space-y-3 text-left">
            {FUTURE_PROMISES.map((t, i) => (
              <li key={t} className="animate-pop rounded-2xl bg-card p-4 shadow-sm" style={{ animationDelay: `${i * 0.5}s` }}>💗 …{t}</li>
            ))}
          </ul>
          <BigButton onClick={() => setStep("ask")}>Já taky!</BigButton>
        </Center>
      )}

      {step === "ask" && (
        <Center>
          <div className="animate-floaty text-6xl">🙈</div>
          <div className="flex min-h-56 flex-col items-center justify-center gap-5">
            {ASK_LINES.slice(0, askShown).map((t, i) => (
              <p key={t} className={`animate-pop ${i === 0 ? "font-display text-3xl" : "text-lg"}`}>{t}</p>
            ))}
          </div>
          <BigButton onClick={() => (askShown < ASK_LINES.length ? setAskShown((n) => n + 1) : setStep("letter"))}>
            {askShown < ASK_LINES.length ? "Okay..." : "Ukaž mi ten dopis"}
          </BigButton>
        </Center>
      )}

      {step === "letter" && (
        <Center>
          <p className="h-6 font-medium text-primary">{ENVELOPE_HINTS[taps] ?? ""}</p>
          <div className="flex h-80 w-full items-center justify-center">
            <button
              aria-label="Otevřít dopis"
              onClick={() => {
                const next = taps + 1;
                if (envelopeOpens(next)) setStep("question");
                else setTaps(next);
              }}
              className="text-[8rem] leading-none transition-transform duration-300 ease-out active:brightness-95"
              style={{ transform: `scale(${envelopeScale(taps)}) rotate(${taps % 2 === 0 ? -4 : 4}deg)` }}
            >
              💌
            </button>
          </div>
        </Center>
      )}

      {step === "question" && (
        <Center>
          <p className="h-6 text-muted-foreground">{revealed ? "" : "Šetřil jsem papírem...✨"}</p>
          <ScratchPaper revealed={revealed} onReveal={() => setRevealed(true)}>
            <div className="w-full rounded-3xl bg-card p-8 shadow-xl">
              <p className="text-muted-foreground">{QUESTION_GREETING}</p>
              <h1 className="mt-4 font-display text-4xl">{QUESTION}</h1>
              <p className="mt-4 text-right font-display italic text-primary">— {MY_NAME} 💖</p>
            </div>
          </ScratchPaper>
          {revealed ? (
            <div className="animate-pop flex w-full gap-3">
              <button onClick={celebrate} className="flex-1 rounded-full bg-love py-4 text-lg font-bold text-primary-foreground shadow-lg transition active:scale-95">Ano 💚</button>
              <button onClick={() => setStep("sure")} className="flex-1 rounded-full bg-muted py-4 text-lg font-bold text-muted-foreground transition active:scale-95">Ne</button>
            </div>
          ) : (
            <button onClick={() => setRevealed(true)} className="h-[60px] text-sm text-muted-foreground underline">Nejde to setřít? Klepni sem</button>
          )}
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
          <h1 className="animate-pop font-display text-5xl text-primary">AWWW!!! JUPÍÍ!!!</h1>
          <p className="text-xl">Takže je to oficiální – jsi můj kluk! 💖</p>
          <p className="text-muted-foreground">Už se nemůžu dočkat všech našich dobrodružství.</p>
          <BigButton onClick={celebrate}>Ještě víc konfet 🎉 (Nepřežeň to, zabuguje ti to mobil... vlastní zkušenost)</BigButton>
          <BigButton onClick={() => setStep("gift")}>Dále</BigButton>
        </Center>
      )}

      {step === "gift" && (
        <Center>
          <div className="animate-floaty text-7xl">🎁</div>
          <h1 className="animate-pop font-display text-3xl text-primary">Chci, aby sis tenhle moment zapamatoval.</h1>
          <p className="animate-pop text-lg">A tak ti dám ještě jeden dárek, který ti bude připomínat. 🩷</p>
          <p className="font-display text-xl italic text-primary">— Tvůj (teď už oficiální) boyfriend Adam</p>
        </Center>
      )}
    </main>
  );
}

function ScratchPaper({ revealed, onReveal, children }: { revealed: boolean; onReveal: () => void; children: React.ReactNode }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const last = useRef<{ x: number; y: number } | null>(null);
  const moves = useRef(0);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const dpr = window.devicePixelRatio || 1;
    const w = canvas.offsetWidth;
    const h = canvas.offsetHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);
    const css = getComputedStyle(document.documentElement);
    const fill = ctx.createLinearGradient(0, 0, w, h);
    fill.addColorStop(0, css.getPropertyValue("--primary").trim());
    fill.addColorStop(1, css.getPropertyValue("--accent").trim());
    ctx.fillStyle = fill;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = css.getPropertyValue("--primary-foreground").trim();
    ctx.font = "600 20px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("✨ Setři mě ✨", w / 2, h / 2);
  }, []);

  const check = () => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let cleared = 0;
    let total = 0;
    for (let i = 3; i < data.length; i += 64) {
      total++;
      if (data[i] === 0) cleared++;
    }
    if (total > 0 && isScratchedEnough(cleared / total)) onReveal();
  };

  const scratch = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const ctx = ref.current?.getContext("2d");
    if (!ctx || !last.current) return;
    const point = { x: e.nativeEvent.offsetX, y: e.nativeEvent.offsetY };
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineWidth = 46;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(last.current.x, last.current.y);
    ctx.lineTo(point.x, point.y);
    ctx.stroke();
    last.current = point;
    if (++moves.current % 12 === 0) check();
  };

  const stop = () => {
    if (!last.current) return;
    last.current = null;
    check();
  };

  return (
    <div className="relative w-full">
      {children}
      <canvas
        ref={ref}
        aria-hidden="true"
        data-testid="scratch"
        className={`absolute inset-0 h-full w-full touch-none rounded-3xl transition-opacity duration-500 ${revealed ? "pointer-events-none opacity-0" : "cursor-pointer"}`}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          last.current = { x: e.nativeEvent.offsetX, y: e.nativeEvent.offsetY };
          scratch(e);
        }}
        onPointerMove={scratch}
        onPointerUp={stop}
        onPointerCancel={stop}
      />
    </div>
  );
}

function Center({ children }: { children: React.ReactNode }) {
  return <div className="my-auto flex w-full max-w-sm flex-col items-center gap-6 text-center">{children}</div>;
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
    <img
      src={profile.photo}
      alt={profile.name}
      className={`object-cover ${className}`}
      style={profile.objectPosition ? { objectPosition: profile.objectPosition } : undefined}
      draggable={false}
    />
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
