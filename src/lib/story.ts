// Texty příběhu a pravidla pro obálku a stírací papír.
export const HIS_NICKNAME = "Vencíku";

export const DEAR = [
  "jsem vděčný, že jsem tě potkal, a že si takový milý a hezký klučina vybral zrovna mě. Je s tebou sranda a cítím se v tvé blízkosti jako doma. Moc si tě vážím a miluju tě!!!🩷",
  "A proto jsem si pro tebe něco připravil. 💕",
];

export const PROMISE_BROKEN = [
  "We made promise, I KNOW,\u00a0 že na dating apps už nikdy nepůjdeme…",
  "Ale ty to dneska porušíš. 🤨",
  "A naposled si zaswajpuješ...",
];

export const THANKS = [
  "Ale, ale... Někdo si tu přece jenom vybral!\u00a0",
  "(Basically nebylo na výběr, kdyby sis vybral někoho jiného, vyřídil bych si to s tebou...😡, doufám, že to zjišťuješ až teď a nestalo se už tak...🤗)\u00a0",
  "\n",
];

export const FUTURE_PROMISES = [
  "že budeme spolu šťastní do konce života!!!",
  "že se jednou vezmeme a bude to ten nejkrásnější den v životě. 👰‍♂️👰‍♂️💅",
  "že si pořídíme aspoň jednoho pejska nebo kočičku (prosííím....🙏).",
  "že spolu už začneme official chodit a budeš můj boyfriend....",
];

// Řádky se objevují postupně, po každém klepnutí jeden další.
export const ASK_LINES = [
  "Ale jedna z těch věcí by se mohla splnit už dneska ne? Abychom u něčeho začali...",
  "Je to docela důležitá věc… 🙈",
  "Dlouho jsem přemýšlel, jak to udělat...",
  "Poslal jsem ti virtuální dopis. 💌",
];

export const QUESTION_GREETING = `Milý ${HIS_NICKNAME},`;
export const QUESTION = "budeš můj boyfriend?";

// Na obálku se musí klepnout několikrát; s každým klepnutím se zvětší a otevře se až po posledním.
export const ENVELOPE_TAPS = 5;
export const ENVELOPE_HINTS = ["Cestoval až z Uherského Brodu, takže je pořádně zabalený, aby se do něho nikdo jiný nedostal...", "Vidíš?", "Ještě..", "Už skoro…", "A teď si ho můžeš otevřít! 🥰"];
export const envelopeScale = (taps: number) => 1 + Math.min(taps, ENVELOPE_TAPS - 1) * 0.25;
export const envelopeOpens = (taps: number) => taps >= ENVELOPE_TAPS;

// Otázka se odhalí, až je setřená aspoň polovina papíru.
export const SCRATCH_REVEAL_RATIO = 0.5;
export const isScratchedEnough = (clearedRatio: number) => clearedRatio >= SCRATCH_REVEAL_RATIO;
