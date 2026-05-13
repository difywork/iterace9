import React, { useMemo, useState } from "react";

const images = {
  hero: "https://1fbd6de654.cbaul-cdnwnd.com/89a62f4549c1ffe4c66036d02479c539/200000046-1584215845/Professional%20Profile%20Photo%20Instagram%20Post%20%20%282%29.png?ph=1fbd6de654",
  maze: "https://1fbd6de654.cbaul-cdnwnd.com/89a62f4549c1ffe4c66036d02479c539/200000064-523785237a/N%C3%A1vrh%20bez%20n%C3%A1zvu%20%285%29.png?ph=1fbd6de654",
  methodik: "https://1fbd6de654.cbaul-cdnwnd.com/89a62f4549c1ffe4c66036d02479c539/200000122-ec842ec844/N%C3%A1vrh%20bez%20n%C3%A1zvu%20%2826%29.png?ph=1fbd6de654",
  applicants: "https://1fbd6de654.cbaul-cdnwnd.com/89a62f4549c1ffe4c66036d02479c539/200000066-e72b3e72b5/N%C3%A1vrh%20bez%20n%C3%A1zvu%20%286%29.png?ph=1fbd6de654",
  packagesHero: "https://1fbd6de654.cbaul-cdnwnd.com/89a62f4549c1ffe4c66036d02479c539/200000024-e4443e4445/dotaznnn.png?ph=1fbd6de654",
  author: "/author.png",
};

const topicPills = [
  "Cíle práce",
  "Metodika",
  "Sběr dat",
  "Práce s AI",
  "Analytická část",
  "Rešerše",
  "Výzkumné metody",
  "Obhajoba",
];

const proofCards = [
  { value: "1000+", label: "závěrečných prací, témat a studentských postupů v praxi" },
  { value: "ČR + SR", label: "zkušenost s tím, jak uvažují vedoucí a komise napříč školami" },
  { value: "0", label: "slibů, že někdo napíše práci za tebe. Tohle je poctivá cesta" },
];

const audienceCards = [
  {
    title: "Dálkaři",
    text: "Když práce, rodina a škola soupeří o stejné dvě hodiny večer.",
  },
  {
    title: "Stresaři",
    text: "Když otevření dokumentu samo o sobě spustí paniku a odkládání.",
  },
  {
    title: "Studenti na začátku",
    text: "Když nevíš, jak začít cíl, osnovu, teoretickou část nebo praktickou část.",
  },
  {
    title: "Výzkumní zoufalci",
    text: "Když se motáš v dotazníku, rozhovoru, datech, vzorku nebo metodice.",
  },
  {
    title: "Poctiví lenivci",
    text: "Když v závěrečné práci nevidíš smysl, ale chceš ji udělat bez podvodu.",
  },
  {
    title: "Odpůrci akademické mluvy",
    text: "Když potřebuješ školní požadavky přeložit do normální řeči.",
  },
];

const simpleCards = [
  {
    title: "Jak vlastně začít?",
    text: "Dostaneš pořadí kroků. Co připravit, co napsat, co zkontrolovat a kdy se pustit do další části.",
    icon: "start",
  },
  {
    title: "Kdy a jak psát metodiku?",
    text: "Uvidíš, co je cíl, metoda, výzkumná otázka, sběr dat, vzorek a jak to celé poskládat.",
    icon: "document",
  },
  {
    title: "Jak to udělat poctivě a bez podvodu?",
    text: "Balíček práci nenapíše za tebe. Ukáže ti ale cestu, aby ses nemotal v kruhu.",
    icon: "police",
  },
  {
    title: "Co když nesnáším statistiku?",
    text: "Klidně ji nesnášej dál, ničemu to vadit nebude :)",
    icon: "chart",
  },
];

const academicWords = [
  "operacionalizovat",
  "triangulace",
  "validace",
  "reliabilita",
  "diskurs",
  "implementovat",
  "reflektovat",
  "narativ",
  "kohorta",
  "parciální",
  "transkripce",
  "meta-analýza",
];

function nb(text) {
  return text.replace(/(^|\s)([aiouvszkAIKOUVSZ])\s+/g, "$1$2\u00A0");
}

function Icon({ name, size = 20, className = "" }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className,
    "aria-hidden": true,
  };

  const icons = {
    arrow: <><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></>,
    book: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5z" /></>,
    check: <><path d="M20 6 9 17l-5-5" /></>,
    shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></>,
    spark: <><path d="M12 3l1.7 4.2L18 9l-4.3 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3z" /><path d="M19 14l.8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14z" /></>,
    cart: <><circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L23 6H6" /></>,
    menu: <><path d="M4 6h16" /><path d="M4 12h16" /><path d="M4 18h16" /></>,
    file: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6" /><path d="M8 13h8" /><path d="M8 17h5" /></>,
    brain: <><path d="M8.5 14A3.5 3.5 0 0 1 5 10.5 3.5 3.5 0 0 1 8.5 7H9a3 3 0 0 1 6 0h.5A3.5 3.5 0 0 1 19 10.5 3.5 3.5 0 0 1 15.5 14" /><path d="M9 7v11" /><path d="M15 7v11" /><path d="M9 18a3 3 0 0 0 6 0" /></>,
    lock: <><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
    start: <><path d="M5 19V5" /><path d="M5 5h10l-1.4 3L15 11H5" /><path d="M19 19H5" /></>,
    document: <><path d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7z" /><path d="M14 2v5h5" /><path d="M9 13h6" /><path d="M9 17h4" /></>,
    police: <><path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3z" /><path d="M9 12h6" /><path d="M10 8h4" /><path d="M12 14v3" /></>,
    chart: <><path d="M4 19V5" /><path d="M4 19h16" /><rect x="7" y="12" width="3" height="4" rx="1" /><rect x="12" y="9" width="3" height="7" rx="1" /><rect x="17" y="6" width="3" height="10" rx="1" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    layers: <><path d="m12 2 9 5-9 5-9-5 9-5z" /><path d="m3 12 9 5 9-5" /><path d="m3 17 9 5 9-5" /></>,
    compass: <><circle cx="12" cy="12" r="9" /><path d="m15 9-2.4 5.6L9 15l2.4-5.6L15 9z" /></>,
    scale: <><path d="m16 16 3-7 3 7" /><path d="m2 16 3-7 3 7" /><path d="M5 9h14" /><path d="M12 3v18" /><path d="M8 21h8" /><path d="M2 16h6" /><path d="M16 16h6" /></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></>,
    calendar: <><rect x="3" y="4" width="18" height="18" rx="3" /><path d="M16 2v4" /><path d="M8 2v4" /><path d="M3 10h18" /></>,
    globe: <><circle cx="12" cy="12" r="10" /><path d="M2 12h20" /><path d="M12 2a15.3 15.3 0 0 1 0 20" /><path d="M12 2a15.3 15.3 0 0 0 0 20" /></>,
    briefcase: <><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" /><path d="M2 12h20" /><path d="M12 12v3" /></>,
    quote: <><path d="M8 12H5a4 4 0 0 1 4-4v2a2 2 0 0 0-2 2v1h1v4H4v-5a6 6 0 0 1 6-6" /><path d="M19 12h-3a4 4 0 0 1 4-4v2a2 2 0 0 0-2 2v1h1v4h-4v-5a6 6 0 0 1 6-6" /></>,
  };

  return <svg {...common}>{icons[name]}</svg>;
}

function Badge({ children, tone = "blue" }) {
  const tones = {
    blue: "border-blue-200 bg-blue-50 text-blue-800",
    dark: "border-white/15 bg-white/[0.08] text-blue-100",
    violet: "border-violet-200 bg-violet-50 text-violet-800",
    white: "border-white/70 bg-white/80 text-slate-900",
  };

  return (
    <span className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold shadow-sm ${tones[tone]}`}>
      {children}
    </span>
  );
}


const packageTabs = [
  {
    id: "vse",
    label: "Vše v jednom",
    icon: "layers",
    badge: "Nejvýhodnější volba",
    title: "Sada všech balíčků v jednom",
    price: "1 799 Kč",
    description:
      "Všechno pohromadě pro člověka, který nechce přemýšlet, co koupit zvlášť, a chce mít od začátku do konce klid. Jednotlivě by balíčky vyšly dráž. Tady je dostanete v jedné sadě se slevou.",
    audience: "Pro studenty, kteří chtějí kompletní výbavu a nechtějí se po cestě zasekávat na každé další části práce.",
    includes: [
      "Poslední záchrana: Deadline za 24h",
      "Praktická část bez boje a bez krve",
      "Piš s AI text jako člověk",
      "Teorie na pohodu za 2 hodiny",
      "Metodika pro líné a dálkaře",
      "Nenávidíš statistiku? To nevadí, i tak to jde :)",
    ],
    cta: "Zobrazit balíček",
    accent: "from-blue-700 to-cyan-500",
  },
  {
    id: "deadline",
    label: "Deadline",
    icon: "clock",
    badge: "Když hoří termín",
    title: "Poslední záchrana: Deadline za 24h",
    price: "599 Kč",
    description:
      "Když termín hoří tak moc, že už nejde nic dlouze promýšlet. Tenhle balíček pomůže rychle poskládat alespoň takovou práci, která má šanci projít.",
    audience: "Pro všechny, kterým teče do bot a potřebují z chaosu rychle udělat alespoň použitelný plán.",
    includes: [
      "krizový postup, co řešit jako první",
      "co nepsat zbytečně navíc",
      "jak rychle dostat práci do průchodného stavu",
      "jak si nerozbít poslední den úplnými nesmysly",
    ],
    cta: "Chci záchranu",
    accent: "from-sky-600 to-blue-700",
  },
  {
    id: "prakticka",
    label: "Praktická část",
    icon: "document",
    badge: "Když začíná praktická část",
    title: "Praktická část bez boje a bez krve",
    price: "499 Kč",
    description:
      "Praktická část bývá místo, kde se spousta studentů rozpadne. Tady dostanete přehledný postup, jak ji uchopit, logicky vystavět a neztratit se v tom.",
    audience: "Pro ty, kteří už nějak zvládli teorii, ale nevědí, co přesně dělat v praktické části.",
    includes: [
      "jak uchopit praktickou část jako celek",
      "co do ní patří a co už ne",
      "jak navázat na cíl práce",
      "jak ji napsat tak, aby dávala smysl i při obhajobě",
    ],
    cta: "Chci praktickou část",
    accent: "from-emerald-500 to-cyan-600",
  },
  {
    id: "ai",
    label: "AI",
    icon: "spark",
    badge: "AI bez robotického textu",
    title: "Piš s AI text jako člověk",
    price: "399 Kč",
    description:
      "Balíček pro práci s AI tak, aby text nepůsobil strojově, nepřipaloval typické fráze a dal se skutečně použít. Ne jak z TikToku, ale normálně a chytře.",
    audience: "Pro každého, kdo chce AI využít, ale nechce, aby výsledek zněl jako generický robotický text.",
    includes: [
      "proč AI text poznáme",
      "typické chyby promptů",
      "práce se stylem autora",
      "zakázané AI fráze",
      "prompty pro teorii i praktickou část",
    ],
    cta: "Chci psát s AI líp",
    accent: "from-violet-600 to-blue-700",
  },
  {
    id: "teorie",
    label: "Teorie",
    icon: "book",
    badge: "Teorie bez nekonečného trápení",
    title: "Teorie na pohodu za 2 hodiny",
    price: "399 Kč",
    description:
      "Teorie nemusí být nekonečné trápení. Když víte, jak ji rozdělit, jakou literaturu vzít a jak ji psát, jde to mnohem rychleji, než si většina lidí myslí.",
    audience: "Pro studenty, kteří potřebují rychle a rozumně postavit teoretická východiska.",
    includes: [
      "jak udělat osnovu a kapitoly",
      "jakou literaturu vybírat",
      "jak psát harvardské odkazy",
      "jakou stylistiku držet",
      "co do teorie nepatří",
      "jak vytvářet rešerše",
    ],
    cta: "Chci zvládnout teorii",
    accent: "from-blue-600 to-indigo-700",
  },
  {
    id: "metodika",
    label: "Metodika",
    icon: "compass",
    badge: "Metodika bez mlhy",
    title: "Metodika pro líné a dálkaře",
    price: "499 Kč",
    description:
      "Metodika vypadá strašidelně hlavně do chvíle, než pochopíte pár souvislostí. Tenhle balíček ji převádí do normální řeči a ukazuje, jak ji napsat rychle a přehledně.",
    audience: "Pro dálkaře, stresaře a všechny, kteří nemají čas týden studovat, co je cíl, metoda, vzorek nebo sběr dat.",
    includes: [
      "z čeho se metodika obvykle skládá",
      "jak vypadají stejné principy v různých oborech",
      "co je opravdu důležité",
      "jak metodiku napsat jednoduše a obhajitelně",
    ],
    cta: "Chci metodiku bez mlhy",
    accent: "from-cyan-600 to-blue-700",
  },
  {
    id: "statistika",
    label: "Statistika",
    icon: "chart",
    badge: "Když čísla lezou krkem",
    title: "Nenávidíš statistiku? To nevadí, i tak to jde :)",
    price: "399 Kč",
    description:
      "Tenhle balíček je pro všechny, kterým tabulky, testy a čísla lezou krkem. Ukáže, co je skutečně potřeba a co bývá jen zbytečný strašák.",
    audience: "Pro studenty, kteří se bojí statistik, výpočtů nebo interpretace výsledků a chtějí to pochopit normálně.",
    includes: [
      "co je nutné a co už bývá navíc",
      "jak se neztratit v základních pojmech",
      "jak rozumět výsledkům bez paniky",
      "jak o číslech psát tak, aby to dávalo smysl",
    ],
    cta: "Chci přežít statistiku",
    accent: "from-blue-500 to-slate-700",
  },
];

function SiteHeader({ active = "home" }) {
  const [openMobile, setOpenMobile] = useState(false);

  const navItems = [
    { href: "/", label: "Úvod", key: "home" },
    { href: "/balicky", label: "Balíčky", key: "balicky" },
    { href: "/o-autorovi", label: "O autorovi", key: "autor" },
    { href: "/#kontakt", label: "Kontakt", key: "kontakt" },
    { href: "/#blog", label: "Blog", key: "blog" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <a href="/" className="flex items-center gap-3">
          <img src="/logo.png" alt="VŠ efektivně" className="h-12 w-auto object-contain" />
        </a>

        <nav className="hidden items-center gap-7 text-sm font-semibold text-slate-600 md:flex">
          {navItems.map((item) => (
            <a key={item.key} className={`transition hover:text-blue-700 ${active === item.key ? "text-blue-700" : ""}`} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a href="/balicky" className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800">
            Vybrat balíček <Icon name="arrow" size={16} />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpenMobile(!openMobile)}
          className="inline-flex rounded-full border border-slate-200 bg-white p-2 text-slate-700 md:hidden"
          aria-label="Otevřít menu"
        >
          <Icon name="menu" size={21} />
        </button>
      </div>
      {openMobile && (
        <div className="border-t border-slate-200 bg-white px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-3 text-sm font-semibold text-slate-700">
            {navItems.map((item) => (
              <a key={item.key} href={item.href}>{item.label}</a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

function ProductVisual({ activePackage, activeId, setActiveId }) {
  const orderedPackages = packageTabs;
  const currentIndex = orderedPackages.findIndex((item) => item.id === activeId);

  const goPrev = () => {
    const prevIndex = (currentIndex - 1 + orderedPackages.length) % orderedPackages.length;
    setActiveId(orderedPackages[prevIndex].id);
  };

  const goNext = () => {
    const nextIndex = (currentIndex + 1) % orderedPackages.length;
    setActiveId(orderedPackages[nextIndex].id);
  };

  const surroundingCards = packageTabs
    .filter((item) => item.id !== activeId && item.id !== "vse")
    .slice(0, 6);

  const positions = [
    "left-7 top-10 -rotate-[8deg] md:left-8 md:top-10",
    "right-7 top-10 rotate-[7deg] md:right-8 md:top-10",
    "left-16 bottom-16 -rotate-[1deg] md:left-16 md:bottom-10",
    "left-1/2 bottom-9 -translate-x-[68%] rotate-[1deg] md:bottom-2",
    "left-1/2 bottom-8 -translate-x-[-2%] -rotate-[1deg] md:bottom-1",
    "right-12 bottom-16 rotate-[1deg] md:right-14 md:bottom-10",
  ];

  const renderActiveLabel = () => {
    if (activePackage.id === "vse") {
      return (
        <>
          <span className="block">Vše</span>
          <span className="block">v jednom</span>
        </>
      );
    }

    return activePackage.label;
  };

  return (
    <div className="relative min-h-[560px] overflow-hidden rounded-[2.6rem] border border-slate-200 bg-[linear-gradient(135deg,#f2f6fb_0%,#f6f8fb_42%,#edf8f8_100%)] p-6 shadow-[0_30px_90px_rgba(15,23,42,0.09)] md:min-h-[660px] md:p-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_22%,rgba(255,255,255,0.92),transparent_26%),radial-gradient(circle_at_80%_10%,rgba(223,244,243,0.75),transparent_28%)]" />
      <div className="absolute left-1/2 top-1/2 h-[17rem] w-[17rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#d9e6fb]" />
      <div className="absolute left-1/2 top-1/2 h-[29rem] w-[29rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#dfeaf5]" />
      <div className="absolute left-1/2 top-1/2 h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#e9f1fa]" />
      <div className="absolute right-5 top-5 h-14 w-14 rounded-full bg-white/45 blur-xl" />
      <div className="absolute bottom-7 right-6 text-white/70">
        <svg width="42" height="42" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8L12 2z" fill="currentColor" opacity="0.9" />
        </svg>
      </div>

      <button
        type="button"
        onClick={goPrev}
        aria-label="Předchozí balíček"
        className="absolute left-5 top-1/2 z-20 hidden h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/80 text-slate-500 shadow-lg shadow-slate-900/8 backdrop-blur-xl transition hover:border-blue-200 hover:text-blue-700 md:flex"
      >
        <Icon name="arrow" size={22} className="rotate-180" />
      </button>

      <button
        type="button"
        onClick={goNext}
        aria-label="Další balíček"
        className="absolute right-5 top-1/2 z-20 hidden h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/80 text-slate-500 shadow-lg shadow-slate-900/8 backdrop-blur-xl transition hover:border-blue-200 hover:text-blue-700 md:flex"
      >
        <Icon name="arrow" size={22} />
      </button>

      <div className="relative z-10 mx-auto flex h-full max-w-[54rem] items-center justify-center">
        {surroundingCards.map((item, index) => (
          <div key={item.id} className={`pointer-events-none absolute hidden w-[13.2rem] md:block ${positions[index] || ""}`}>
            <PackageMiniCard item={item} emphasis={false} />
          </div>
        ))}

        <div className="relative z-10 mx-auto mt-24 w-full max-w-[25.5rem] md:mt-12">
          <div className="absolute inset-3 rounded-[2.6rem] bg-[radial-gradient(circle_at_25%_20%,rgba(255,255,255,0.35),transparent_30%),linear-gradient(145deg,rgba(255,255,255,0.14),rgba(255,255,255,0.04))] blur-md" />
          <div className={`relative overflow-hidden rounded-[2.75rem] border border-white/20 bg-gradient-to-br ${activePackage.accent} px-8 pb-10 pt-8 text-white shadow-[0_30px_70px_rgba(37,99,235,0.32)]`}>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_18%,rgba(255,255,255,0.22),transparent_26%),linear-gradient(180deg,rgba(255,255,255,0.12),transparent_46%)]" />
            <div className="absolute inset-[0.35rem] rounded-[2.45rem] border border-white/18" />
            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="mb-8 flex h-28 w-28 items-center justify-center rounded-[2rem] border border-white/14 bg-white/12 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-2xl">
                <div className="flex h-16 w-16 items-center justify-center rounded-[1.35rem] bg-white/90 text-blue-700 shadow-[0_12px_24px_rgba(15,23,42,0.14)]">
                  <Icon name={activePackage.icon} size={30} />
                </div>
              </div>

              <p className="text-4xl font-bold leading-tight tracking-[-0.04em] text-white md:text-[3.7rem]">
                {renderActiveLabel()}
              </p>
              <p className="mt-5 max-w-[14rem] text-xl font-semibold leading-8 text-blue-50 md:text-[1.95rem] md:leading-9">
                {activePackage.badge}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PackageMiniCard({ item, emphasis = false, compact = false }) {
  const toneMap = {
    prakticka: "from-slate-50 to-white text-blue-700",
    deadline: "from-slate-50 to-white text-blue-700",
    ai: "from-slate-50 to-white text-violet-700",
    teorie: "from-slate-50 to-white text-blue-700",
    metodika: "from-slate-50 to-white text-blue-700",
    statistika: "from-slate-50 to-white text-blue-700",
  };

  const iconTone = {
    prakticka: "bg-blue-50 text-blue-700",
    deadline: "bg-blue-50 text-blue-700",
    ai: "bg-violet-50 text-violet-700",
    teorie: "bg-blue-50 text-blue-700",
    metodika: "bg-blue-50 text-blue-700",
    statistika: "bg-blue-50 text-blue-700",
  };

  const copyMap = {
    prakticka: "Bez boje a bez krve",
    deadline: "Poslední záchrana za 24h",
    ai: "Piš s AI jako člověk",
    teorie: "Na pohodu za 2 hodiny",
    metodika: "Pro líné a dálkaře",
    statistika: "Bez paniky z čísel",
  };

  const subtitle = copyMap[item.id] || item.badge;

  return (
    <div className={`overflow-hidden rounded-[2rem] border border-white/80 bg-gradient-to-br ${toneMap[item.id] || "from-white to-slate-50 text-blue-700"} px-5 py-5 text-center shadow-[0_18px_40px_rgba(15,23,42,0.12)] backdrop-blur-xl transition ${emphasis ? "scale-[1.02]" : ""} ${compact ? "py-4" : ""}`}>
      <div className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-[1.35rem] ${iconTone[item.id] || "bg-blue-50 text-blue-700"} shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]`}>
        <Icon name={item.icon} size={28} />
      </div>
      <p className="text-[1.05rem] font-bold leading-6 tracking-[-0.02em] text-slate-900">{item.label}</p>
      <p className="mt-2 text-[0.9rem] leading-7 text-slate-500">{subtitle}</p>
    </div>
  );
}

function PackagesSelector() {
  const [activeId, setActiveId] = useState("vse");
  const activePackage = packageTabs.find((item) => item.id === activeId) || packageTabs[0];

  return (
    <section id="vyber" className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
      <div className="relative overflow-hidden rounded-[2.4rem] border border-blue-100 bg-[linear-gradient(135deg,#f6fbff_0%,#f2f7ff_52%,#effdf7_100%)] p-6 shadow-xl shadow-blue-950/[0.08] md:p-10">
        <div className="absolute -left-24 top-12 h-72 w-72 rounded-full bg-blue-200/35 blur-3xl" />
        <div className="absolute -right-28 bottom-0 h-80 w-80 rounded-full bg-emerald-200/35 blur-3xl" />

        <div className="relative z-10 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-700">Balíčky podle problému</p>
          <h2 className="mx-auto mt-3 max-w-5xl text-5xl font-semibold leading-[1.04] tracking-[-0.045em] text-slate-950 md:text-6xl">
            Vyberte balíček podle toho, kde se právě zasekáváte
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-lg leading-7 text-slate-600">
            Nemusíte kupovat všechno. Stačí začít tam, kde vás to teď nejvíc brzdí.
          </p>
        </div>

        <div className="relative z-10 mt-9 overflow-x-auto pb-2">
          <div className="mx-auto flex min-w-max justify-center rounded-[1.2rem] border border-slate-200 bg-white/70 p-1 shadow-sm backdrop-blur-xl">
            {packageTabs.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className={`flex items-center gap-2 rounded-[1rem] px-5 py-3 text-sm font-bold transition ${
                  activeId === item.id
                    ? "bg-white text-blue-700 shadow-md shadow-blue-950/10 ring-1 ring-blue-100"
                    : "text-slate-600 hover:bg-white/70 hover:text-slate-950"
                }`}
              >
                <Icon name={item.icon} size={19} />
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="relative z-10 mt-5 grid gap-7 rounded-[2rem] bg-white p-6 shadow-xl shadow-blue-950/[0.08] lg:grid-cols-[0.85fr_1.15fr] lg:p-9">
          <div className="flex flex-col justify-between">
            <div>
              <span className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-blue-700 ring-1 ring-blue-100">
                {activePackage.badge}
              </span>
              <h3 className="mt-6 text-4xl font-semibold leading-[1.06] tracking-[-0.04em] text-slate-950 md:text-5xl">
                {activePackage.title}
              </h3>
              <p className="mt-4 text-3xl font-semibold tracking-tight text-blue-700">{activePackage.price}</p>
              <p className="mt-4 max-w-2xl text-base leading-6 text-slate-600">{activePackage.description}</p>

              <div className="mt-6 rounded-[1.3rem] border border-slate-200 bg-slate-50/70 p-5">
                <p className="text-sm font-bold uppercase tracking-[0.14em] text-slate-500">Pro koho je</p>
                <p className="mt-2 text-base leading-6 text-slate-700">{activePackage.audience}</p>
              </div>

              <div className="mt-6">
                <p className="text-base font-bold text-slate-950">Obsahuje</p>
                <ul className="mt-3 grid gap-2">
                  {activePackage.includes.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-5 text-slate-700">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-700 text-white">
                        <Icon name="check" size={13} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#kontakt-balicky" className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-700 px-7 py-3 text-sm font-bold text-white shadow-lg shadow-blue-700/20 transition hover:bg-blue-800">
                {activePackage.cta} <Icon name="arrow" size={16} />
              </a>
              <a href="#porovnani" className="inline-flex items-center justify-center gap-2 rounded-full border border-blue-200 bg-white px-7 py-3 text-sm font-bold text-blue-700 transition hover:bg-blue-50">
                Porovnat balíčky <Icon name="scale" size={16} />
              </a>
            </div>
          </div>

          <ProductVisual activePackage={activePackage} activeId={activeId} setActiveId={setActiveId} />
        </div>
      </div>
    </section>
  );
}

function PackagesHero() {
  return (
    <section className="mx-auto max-w-[1600px] px-4 pt-3 lg:px-6 lg:pt-4">
      <div className="relative overflow-hidden rounded-[1.6rem] bg-[radial-gradient(circle_at_78%_32%,rgba(34,211,238,0.42),transparent_26%),radial-gradient(circle_at_92%_42%,rgba(74,222,128,0.28),transparent_28%),linear-gradient(135deg,#08205c_0%,#0b47b5_44%,#00a6d5_100%)] px-8 py-10 text-white shadow-2xl shadow-blue-950/20 md:px-12 md:py-14 lg:px-14 lg:py-16">
        <div className="absolute left-[54%] top-[-18%] h-[34rem] w-[34rem] rounded-full border-[4px] border-lime-200/55" />
        <div className="absolute right-[-6%] top-[-10%] h-[32rem] w-[18rem] rotate-[18deg] rounded-[2.5rem] border border-cyan-200/30 bg-cyan-200/8" />
        <div className="absolute bottom-[-22%] left-[20%] h-[28rem] w-[28rem] rounded-full border border-cyan-100/20" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_80%,rgba(255,255,255,0.06),transparent_26%)]" />

        <div className="relative z-10 grid min-h-[420px] gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
          <div className="pb-4 lg:pb-10">
            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.02] tracking-[-0.055em] md:text-6xl lg:text-[5.25rem]">
              Vyberte balíček, který vám skutečně pomůže
            </h1>
            <p className="mt-7 max-w-2xl text-lg font-semibold leading-7 text-blue-50 md:text-[1.28rem] md:leading-8">
              Začněte třeba tím, co vám právě teď nejvíc uleví :). Nebo si balíčky nakombinujte podle potřeby. Názvy jsou voleny tak, aby bylo jasné, co balíčky skutečně obsahují.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#vyber" className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-7 py-4 text-sm font-bold text-blue-700 shadow-lg shadow-blue-950/15 transition hover:bg-blue-50">
                Vybrat balíček <Icon name="arrow" size={17} />
              </a>
              <a href="#jak-funguji" className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/60 bg-white/[0.08] px-7 py-4 text-sm font-bold text-white transition hover:bg-white/[0.14]">
                Jak balíčky fungují <Icon name="arrow" size={17} />
              </a>
            </div>
          </div>

          <div className="relative min-h-[300px] lg:min-h-[420px]">
            <div className="absolute bottom-3 right-8 h-16 w-[78%] rounded-full bg-blue-950/30 blur-2xl" />
            <img
              src="/package-hero-crop.png"
              alt="Metodik s balíčky metodiky, dotazníků a práce s AI"
              className="absolute bottom-0 right-0 z-10 w-full max-w-[760px] object-contain"
              style={{
                maskImage: "linear-gradient(to left, black 72%, rgba(0,0,0,0.92) 84%, transparent 100%), linear-gradient(to top, black 84%, transparent 100%)",
                WebkitMaskImage: "linear-gradient(to left, black 72%, rgba(0,0,0,0.92) 84%, transparent 100%), linear-gradient(to top, black 84%, transparent 100%)",
                maskComposite: "intersect",
                WebkitMaskComposite: "source-in",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function PackagesInfo() {
  const cards = [
    {
      title: "Balíčky práci nenapíšou",
      text: "Dostanete postup, strukturu a vysvětlení. Psát budete vy, jen už nebudete tápat, co má přijít dál.",
      icon: "shield",
    },
    {
      title: "Kupujete konkrétní pomoc",
      text: "Každý balíček řeší určitou bolest: deadline, praktickou část, metodiku, AI, teorii nebo statistiku.",
      icon: "layers",
    },
    {
      title: "Můžete začít jedním",
      text: "Nepotřebujete hned všechno. Když ale chcete klid, sada všech balíčků dává největší smysl.",
      icon: "check",
    },
  ];

  return (
    <section id="jak-funguji" className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
      <div className="grid gap-5 md:grid-cols-3">
        {cards.map((card) => (
          <article key={card.title} className="rounded-[1.8rem] border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-950/10">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
              <Icon name={card.icon} size={25} />
            </div>
            <h3 className="text-2xl font-semibold tracking-tight text-slate-950">{card.title}</h3>
            <p className="mt-3 text-base leading-6 text-slate-600">{card.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function PackagesFooterCta() {
  return (
    <section id="kontakt-balicky" className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
      <div className="relative overflow-hidden rounded-[2.3rem] bg-slate-950 p-8 text-white shadow-2xl shadow-slate-950/20 md:p-12">
        <div className="absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(circle_at_70%_30%,rgba(37,99,235,0.35),transparent_38%),radial-gradient(circle_at_60%_80%,rgba(45,212,191,0.20),transparent_35%)]" />
        <div className="relative z-10 max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-200">Další krok</p>
          <h2 className="mt-4 text-5xl font-semibold leading-[1.04] tracking-[-0.045em] md:text-6xl">
            Vyberte jeden balíček, nebo vezměte všechno najednou
          </h2>
          <p className="mt-5 text-lg leading-7 text-slate-300">
            Teď jde hlavně o to, abyste se pohnuli z místa. Začněte tam, kde vás práce nejvíc brzdí.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#vyber" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-slate-950 transition hover:bg-blue-50">
              Zpět na výběr <Icon name="arrow" size={17} />
            </a>
            <a href="/" className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/[0.08] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-white/[0.14]">
              Zpět na úvod
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function BalickyPage() {
  const currentYear = useMemo(() => new Date().getFullYear(), []);

  return (
    <main className="min-h-screen bg-[#f5f9fc] text-slate-950">
      <SiteHeader active="balicky" />
      <PackagesHero />
      <PackagesSelector />
      <PackagesInfo />
      <PackagesFooterCta />

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-8 text-sm text-slate-500 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>© {currentYear} VŠ efektivně. Všechna práva vyhrazena.</p>
          <div className="flex flex-wrap gap-5">
            <a href="/" className="hover:text-blue-700">Úvod</a>
            <a href="/balicky" className="hover:text-blue-700">Balíčky</a>
            <a href="/o-autorovi" className="hover:text-blue-700">O autorovi</a>
            <a href="/#kontakt" className="hover:text-blue-700">Kontakt</a>
            <a href="/#blog" className="hover:text-blue-700">Blog</a>
          </div>
        </div>
      </footer>
    </main>
  );
}



const authorStats = [
  { value: "1000+ prací", label: "Zkušenost z praxe", icon: "users" },
  { value: "6 let", label: "Pomoc studentům", icon: "calendar" },
  { value: "CZ i SK", label: "Školy napříč regiony", icon: "globe" },
  { value: "Metodologie + AI", label: "Silná kombinace", icon: "brain" },
];

const authorStrengths = [
  {
    title: "Metodologie výzkumu",
    text: "Od cíle práce přes metodiku až po interpretaci výsledků. Jasně, logicky a bez zbytečné mlhy.",
    icon: "chart",
    tone: "violet",
  },
  {
    title: "Praxe napříč obory",
    text: "Pedagogika, psychologie, management, právo, statistika, technické obory i další oblasti.",
    icon: "briefcase",
    tone: "blue",
  },
  {
    title: "AI bez akademické mlhy",
    text: "Praktické a poctivé využití AI při studiu, rešerši a organizaci práce bez zbytečných zkratek.",
    icon: "spark",
    tone: "violet",
  },
];

function AuthorPage() {
  const currentYear = useMemo(() => new Date().getFullYear(), []);

  return (
    <main className="min-h-screen bg-[#f7fbff] text-slate-950">
      <SiteHeader active="autor" />

      <section className="relative overflow-hidden border-b border-blue-100/70 bg-[linear-gradient(135deg,#ffffff_0%,#f4f9ff_48%,#eef6ff_100%)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_14%_20%,rgba(147,197,253,0.20),transparent_34%),radial-gradient(circle_at_88%_18%,rgba(196,181,253,0.22),transparent_30%)]" />
        <div className="absolute right-0 top-0 h-full w-[58%] bg-[radial-gradient(circle_at_72%_38%,rgba(219,234,254,0.72),transparent_34%),linear-gradient(135deg,transparent_0%,transparent_38%,rgba(124,58,237,0.10)_38%,rgba(59,130,246,0.09)_100%)]" />
        <div className="absolute bottom-0 right-[5%] h-[34rem] w-[34rem] rounded-full border border-blue-200/40" />
        <div className="absolute right-[9%] top-[30%] hidden grid-cols-7 gap-2 opacity-40 lg:grid">
          {Array.from({ length: 49 }).map((_, i) => (
            <span key={i} className="h-1.5 w-1.5 rounded-full bg-white" />
          ))}
        </div>

        <div className="relative z-10 mx-auto grid max-w-7xl gap-10 px-5 pt-14 lg:grid-cols-[0.98fr_1.02fr] lg:px-8 lg:pt-20">
          <div className="pb-12 lg:pb-20">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-700">O autorovi</p>
            <h1 className="mt-5 max-w-4xl text-5xl font-semibold leading-[1.04] tracking-[-0.05em] text-slate-950 md:text-6xl">
              Akademik, který pomohl více než tisíci závěrečných prací
            </h1>

            <div className="mt-6 max-w-2xl space-y-4 text-[1.02rem] leading-6 text-slate-700">
              <p>
                Autor je vysokoškolsky vzdělaný napříč řadou oborů a studoval i na zahraničních univerzitách v Irsku a Anglii. Dlouhodobě se věnuje tomu, jak studentům ušetřit čas a vysvětlit složité akademické požadavky lidsky a srozumitelně.
              </p>
              <p>
                Po dobu šesti let pomáhal se zpracováním bakalářských, diplomových, rigorózních, MBA a MSc prací. Rukama mu prošlo přes 1000 prací, díky čemuž detailně zná styl psaní studentů, požadavky vedoucích i rozdíly mezi školami v Česku a na Slovensku.
              </p>
              <p>
                Největší devizou autora je metodologie výzkumu, práce s odbornými zdroji a schopnost převádět akademický jazyk do normální řeči. Dlouhodobě se věnuje také principům umělé inteligence a jejich smysluplnému využití při studiu.
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="/balicky" className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-700/20 transition hover:bg-blue-800">
                Přejít na balíčky <Icon name="arrow" size={16} />
              </a>
              <a href="/#blog" className="inline-flex items-center justify-center gap-2 rounded-xl border border-blue-200 bg-white/80 px-6 py-3 text-sm font-bold text-blue-700 shadow-sm transition hover:bg-blue-50">
                <Icon name="file" size={16} /> Přečíst články
              </a>
            </div>
          </div>

          <div className="relative flex min-h-[420px] items-end justify-center lg:min-h-[610px]">
            <div className="absolute bottom-0 right-0 h-[28rem] w-[28rem] rounded-full bg-blue-200/20 blur-3xl" />
            <div className="absolute bottom-0 h-[76%] w-[72%] rounded-t-[3rem] bg-[linear-gradient(135deg,rgba(255,255,255,0.55),rgba(219,234,254,0.20))] backdrop-blur-sm" />
            <img
              src={images.author}
              alt="Autor VŠ efektivně"
              className="relative z-10 max-h-[610px] w-auto object-contain drop-shadow-[0_30px_45px_rgba(15,23,42,0.18)]"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-7 lg:px-8">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {authorStats.map((item) => (
            <article key={item.value} className="flex items-center gap-5 rounded-[1.35rem] border border-blue-100 bg-white p-5 shadow-sm shadow-blue-950/[0.03]">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                <Icon name={item.icon} size={26} />
              </div>
              <div>
                <p className="text-xl font-bold tracking-[-0.03em] text-slate-950">{item.value}</p>
                <p className="mt-1 text-sm leading-5 text-slate-500">{item.label}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-8 lg:px-8">
        <h2 className="text-center text-4xl font-semibold tracking-[-0.045em] text-slate-950">V čem je autor nejsilnější</h2>
        <div className="mt-7 grid gap-5 lg:grid-cols-3">
          {authorStrengths.map((item) => (
            <article key={item.title} className="flex gap-5 rounded-[1.6rem] border border-blue-100 bg-white p-6 shadow-sm shadow-blue-950/[0.03] transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-950/10">
              <div className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-3xl ${item.tone === "violet" ? "bg-violet-50 text-violet-700" : "bg-blue-50 text-blue-700"}`}>
                <Icon name={item.icon} size={28} />
              </div>
              <div>
                <h3 className="text-xl font-bold tracking-[-0.03em] text-slate-950">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 lg:px-8">
        <div className="rounded-[1.6rem] border border-blue-100 bg-white/80 px-7 py-7 text-center shadow-sm shadow-blue-950/[0.03]">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-blue-300">
            <Icon name="quote" size={28} />
          </div>
          <p className="mx-auto mt-4 max-w-4xl text-2xl font-medium italic leading-9 tracking-[-0.02em] text-slate-900">
            Nehledám izolované poznatky. Hledám principy, které se opakují napříč obory.
          </p>
          <p className="mt-3 text-sm font-semibold text-slate-500">Filozofie autora</p>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-8 text-sm text-slate-500 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>© {currentYear} VŠ efektivně. Všechna práva vyhrazena.</p>
          <div className="flex flex-wrap gap-5">
            <a href="/" className="hover:text-blue-700">Úvod</a>
            <a href="/balicky" className="hover:text-blue-700">Balíčky</a>
            <a href="/o-autorovi" className="hover:text-blue-700">O autorovi</a>
            <a href="/#kontakt" className="hover:text-blue-700">Kontakt</a>
            <a href="/#blog" className="hover:text-blue-700">Blog</a>
          </div>
        </div>
      </footer>
    </main>
  );
}


export default function VSEfektivneMicrosoftStyleHomepage() {
  const [openMobile, setOpenMobile] = useState(false);
  const currentYear = useMemo(() => new Date().getFullYear(), []);
  const path = typeof window !== "undefined" ? window.location.pathname : "/";

  if (path === "/balicky" || path === "/balicky/") {
    return <BalickyPage />;
  }

  if (path === "/o-autorovi" || path === "/o-autorovi/" || path === "/bio" || path === "/bio/") {
    return <AuthorPage />;
  }

  return (
    <main className="min-h-screen bg-[#f5f9fc] text-slate-950">
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#uvod" className="flex items-center gap-3">
            <div className="flex h-12 w-36 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white px-3 shadow-sm">
              <img src="/logo.png" alt="VŠ efektivně" className="h-10 w-auto object-contain" />
            </div>
            <div className="hidden sm:block">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-700">Balíčky</p>
              <p className="text-sm font-semibold text-slate-600">pro vysokoškoláky</p>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-semibold text-slate-600 md:flex">
            <a className="transition hover:text-blue-700" href="#obsah">Co najdeš</a>
            <a className="transition hover:text-blue-700" href="/balicky">Balíčky</a>
            <a className="transition hover:text-blue-700" href="/o-autorovi">O autorovi</a>
            <a className="transition hover:text-blue-700" href="#kontakt">Kontakt</a>
            <a className="transition hover:text-blue-700" href="#blog">Blog</a>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a href="/balicky" className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800">
              Koupit balíček <Icon name="arrow" size={16} />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpenMobile(!openMobile)}
            className="inline-flex rounded-full border border-slate-200 bg-white p-2 text-slate-700 md:hidden"
            aria-label="Otevřít menu"
          >
            <Icon name="menu" size={21} />
          </button>
        </div>
        {openMobile && (
          <div className="border-t border-slate-200 bg-white px-5 py-4 md:hidden">
            <nav className="flex flex-col gap-3 text-sm font-semibold text-slate-700">
              <a href="#obsah">Co najdeš</a>
              <a href="/balicky">Balíčky</a>
              <a href="/o-autorovi">O autorovi</a>
              <a href="#kontakt">Kontakt</a>
              <a href="#blog">Blog</a>
            </nav>
          </div>
        )}
      </header>

      <section id="uvod" className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_14%_18%,rgba(37,99,235,0.18),transparent_34%),radial-gradient(circle_at_88%_10%,rgba(124,58,237,0.17),transparent_30%),linear-gradient(180deg,#ffffff_0%,#eef6fc_100%)]" />
        <div className="absolute left-[56%] top-24 -z-10 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute right-0 top-0 -z-10 h-full w-1/2 bg-[linear-gradient(135deg,transparent_0%,transparent_40%,rgba(37,99,235,0.08)_40%,rgba(37,99,235,0.08)_100%)]" />

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-[1.08fr_0.92fr] lg:px-8 lg:py-24">
          <div>
            <Badge>
              <Icon name="spark" size={16} />
              Balíčky pro vysokoškoláky
            </Badge>
            <h1 className="mt-7 max-w-4xl text-5xl font-semibold leading-[1.03] tracking-[-0.055em] text-slate-950 text-balance md:text-6xl lg:text-7xl">
              {nb("Materiály od člověka, který už pomohl projít tisícům závěrečných prací")}
            </h1>
            <p className="mt-7 max-w-3xl text-[1.05rem] leading-7 text-slate-600 text-pretty">
              {nb("Přesně vím, kde studenti ztrácí čas, kde dělají chyby a co vedoucí u bakalářek a diplomek skutečně řeší. Najdeš tu podklady, které nejsou obecné rady z internetu ani od rádoby mistrů z TikToku, ale výběr postavený na zkušenosti s tisíci témat a dokončených prací od akademika.")}
            </p>

            <div className="mt-8 flex flex-wrap gap-2" id="obsah">
              {topicPills.map((topic, index) => (
                <span
                  key={nb(topic)}
                  className={`rounded-full px-4 py-2 text-sm font-bold shadow-sm ring-1 ring-slate-200 ${
                    index === 0 ? "bg-blue-700 text-white ring-blue-700" : "bg-white/85 text-slate-700 backdrop-blur-xl"
                  }`}
                >
                  {nb(topic)}
                </span>
              ))}
            </div>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="/balicky" className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-700 px-7 py-3.5 text-sm font-bold text-white shadow-xl shadow-blue-700/20 transition hover:bg-blue-800">
                Koupit balíček <Icon name="arrow" size={17} />
              </a>
              <a href="#blog" className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-bold text-slate-900 shadow-sm transition hover:border-blue-300 hover:text-blue-800">
                {nb("Užitečné články k závěrečným pracím a studiu")}
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-5 top-8 z-10 hidden rounded-3xl border border-blue-100 bg-white/90 p-4 shadow-xl shadow-blue-950/10 backdrop-blur-xl lg:block">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">Problém</p>
              <p className="mt-2 max-w-48 text-sm font-semibold leading-5 text-slate-900">Víš, že musíš psát. Nevíš, kde přesně začít.</p>
            </div>
            <div className="rounded-[2.2rem] border border-white/70 bg-white/80 p-4 shadow-2xl shadow-blue-950/10 backdrop-blur-xl">
              <div className="overflow-hidden rounded-[1.7rem] bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 p-5 text-white">
                <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-red-400" />
                    <span className="h-3 w-3 rounded-full bg-yellow-300" />
                    <span className="h-3 w-3 rounded-full bg-green-400" />
                  </div>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-blue-100">student.mode</span>
                </div>
                <img src={images.hero} alt="Student u počítače a metodik" className="mx-auto max-h-[520px] w-full object-contain" />
              </div>
            </div>
            <div className="absolute -right-3 bottom-7 hidden rounded-3xl bg-blue-700 p-5 text-white shadow-xl shadow-blue-700/25 lg:block">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-100">Řešení</p>
              <p className="mt-2 max-w-48 text-sm font-semibold leading-5">Dostaneš postup, který se dá použít hned.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-10 lg:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          {proofCards.map((item) => (
            <div key={nb(item.label)} className="rounded-[1.7rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-950/10">
              <p className="text-3xl font-semibold tracking-tight text-slate-950">{item.value}</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">{nb(item.label)}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="nabidka" className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-stretch">
          <div className="relative overflow-hidden rounded-[2.45rem] bg-slate-950 p-8 text-white shadow-2xl shadow-blue-950/25 md:p-10 lg:p-12">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(37,99,235,0.42),transparent_34%),radial-gradient(circle_at_88%_18%,rgba(124,58,237,0.34),transparent_32%),linear-gradient(135deg,#020617_0%,#07132d_48%,#0b1f4d_100%)]" />
            <div className="absolute -bottom-24 -right-20 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl" />
            <div className="relative z-10 flex min-h-[610px] flex-col justify-between">
              <div>
                <Badge tone="dark">
                  <Icon name="brain" size={16} />
                  Co mi to tu teda vlastně nabízíš?
                </Badge>
                <h2 className="mt-8 text-5xl font-semibold leading-[1.03] tracking-[-0.052em] md:text-6xl">
                  Balíčky, které pomohou překonat strach ze psaní
                </h2>
                <p className="mt-7 max-w-2xl text-lg leading-7 text-slate-200">
                  Postupy a metody jsou vytvořené s důrazem na jednoduchost, abyste neztráceli čas a i přesto měli obhajitelnou práci.
                </p>
                <p className="mt-6 max-w-2xl text-base leading-6 text-slate-300">
                  V době TikToku vám kdekdo poradí, jaký nástroj použít a jaké AI si otevřít. Tady ale dostáváte produkty a služby od člověka, který pomáhal vytvořit nebo dotáhnout tisíce prací, zná myšlenkové pochody stovek vedoucích po celé ČR i na Slovensku a staví postupy na akademickém základu i extrémně široké zkušenosti.
                </p>
              </div>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href="#kontakt" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-blue-50">
                  Koupit balíček <Icon name="cart" size={16} />
                </a>
                <a href="#blog" className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/[0.08] px-6 py-3 text-sm font-bold text-white transition hover:bg-white/[0.14]">
                  Přejít na blog
                </a>
              </div>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {simpleCards.map((card, index) => (
              <article key={card.title} className="flex min-h-[300px] flex-col justify-between rounded-[2.15rem] border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-950/10 lg:p-9">
                <div>
                  <div className={`mb-8 flex h-[72px] w-[72px] items-center justify-center rounded-[1.55rem] ${index === 1 ? "bg-blue-700 text-white" : "bg-blue-50 text-blue-700"}`}>
                    <Icon name={card.icon} size={31} />
                  </div>
                  <h3 className="text-3xl font-semibold leading-[1.08] tracking-[-0.035em] text-slate-950 md:text-4xl">
                    {card.title}
                  </h3>
                  <p className="mt-6 text-base leading-6 text-slate-600">{card.text}</p>
                </div>
                <a href="#kontakt" className="mt-7 inline-flex items-center gap-2 text-lg font-bold text-blue-700 transition hover:gap-3">
                  Chci postup <Icon name="arrow" size={20} />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="jazyk" className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.96fr_1.04fr] lg:items-center">
          <div className="relative order-2 lg:order-1">
            <div className="absolute -inset-5 -z-10 rounded-[2.5rem] bg-blue-100/70 blur-2xl" />
            <div className="rounded-[2.2rem] border border-slate-200 bg-white p-4 shadow-xl shadow-blue-950/10">
              <img src={images.maze} alt="Metodik v akademickém bludišti" className="mx-auto max-h-[540px] w-full object-contain" />
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <Badge tone="violet">
              <Icon name="shield" size={16} />
              Akademický jazyk přeložený do normální řeči
            </Badge>
            <h2 className="mt-7 text-5xl font-semibold leading-[1.04] tracking-[-0.045em] text-slate-950 text-balance md:text-6xl">
              {nb("Jestli u psaní vypadáte jako náš metodik, je to úplně zbytečné")}
            </h2>
            <p className="mt-6 text-lg leading-7 text-slate-600 text-pretty">
              {nb("Všechno je těžké, když nevíte, jak na to. Na bakalářských a diplomových seminářích vám to většinou řeknou, ale svým jazykem. Akademici mají prostě vlastní styl vyjadřování. Když jejich výklad přetáhnu do normální řeči, často zjistíte, že jde o úplně triviální věci.")}
            </p>
            <div className="mt-8 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue-700">Proč tomu nerozumíte od profesorů?</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {academicWords.map((word) => (
                  <span key={nb(word)} className="rounded-full bg-slate-100 px-3 py-1.5 text-sm font-semibold text-slate-700 ring-1 ring-slate-200">
                    {nb(word)}
                  </span>
                ))}
              </div>
              <p className="mt-5 text-base leading-6 text-slate-600 text-pretty">
                {nb("V praxi vás často zahlcují těmito slovy. Jenže skoro vždycky se dají vysvětlit lidsky, bez pózy a bez toho, aby člověk předstíral, že je konferenční sborník.")}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="relative overflow-hidden rounded-[2.3rem] bg-gradient-to-br from-blue-700 via-indigo-700 to-violet-800 p-8 text-white shadow-2xl shadow-blue-950/20 md:p-12">
          <div className="absolute right-0 top-0 h-full w-1/2 bg-[radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.22),transparent_36%)]" />
          <div className="relative z-10 grid gap-8 lg:grid-cols-[1fr_0.72fr] lg:items-center">
            <div>
              <Icon name="quote" size={52} className="text-blue-100" />
              <h2 className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-[-0.04em] md:text-5xl">
                {nb("„Balíčky ti práci nenapíšou, ale s balíčky práci napíšeš“")}
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-7 text-blue-50 text-pretty">
                {nb("Bez balíčku možná jo. S balíčkem určitě a rychleji. Balíček je návod, jako byste podle něj stavili hrad z lega.")}
              </p>
            </div>
            <div className="rounded-[2rem] bg-white/[0.12] p-4 ring-1 ring-white/[0.18]">
              <img src={images.methodik} alt="Metodik přemýšlí nad postupem" className="mx-auto max-h-[420px] w-full object-contain drop-shadow-[0_18px_28px_rgba(15,23,42,0.28)]" />
            </div>
          </div>
        </div>
      </section>

      <section id="pro-koho" className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="mx-auto mb-10 max-w-5xl text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-blue-700">Pro koho</p>
          <h2 className="text-5xl font-semibold leading-[1.04] tracking-[-0.045em] text-slate-950 text-balance md:text-6xl">
            {nb("Největší efekt poznají ti, kterým už nezbývá moc sil")}
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-7 text-slate-600 text-pretty">
            {nb("Balíčky jsou vhodné skoro pro každého. Nejvíc ale pomůžou lidem, kteří studují při práci, řeší rodinu, nestíhají a zároveň chtějí práci dokončit poctivě.")}
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr] lg:items-stretch">
          <div className="flex min-h-[520px] items-center justify-center rounded-[2.2rem] border border-slate-200 bg-white p-6 shadow-xl shadow-blue-950/10">
            <img src={images.applicants} alt="Různí studenti čekají na pomoc metodika" className="mx-auto max-h-[460px] w-full object-contain" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {audienceCards.map((item) => (
              <article key={nb(item.title)} className="rounded-[1.6rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-950/10">
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                  <Icon name="check" size={20} />
                </div>
                <h3 className="text-xl font-semibold tracking-tight text-slate-950">{nb(item.title)}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{nb(item.text)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="blog" className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="relative overflow-hidden rounded-[2.2rem] border border-blue-100/80 bg-[linear-gradient(135deg,#f4f9ff_0%,#f7f6ff_48%,#f5f8ff_100%)] p-8 shadow-xl shadow-blue-950/[0.08] md:p-12">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_12%,rgba(147,197,253,0.22),transparent_26%),radial-gradient(circle_at_86%_16%,rgba(196,181,253,0.26),transparent_28%),radial-gradient(circle_at_88%_88%,rgba(96,165,250,0.12),transparent_24%)]" />
          <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-blue-200/25 blur-3xl" />
          <div className="absolute -bottom-28 right-[-8rem] h-72 w-[28rem] rotate-[-17deg] rounded-[3rem] bg-gradient-to-r from-blue-200/15 via-indigo-300/20 to-fuchsia-200/15 blur-2xl" />
          <div className="absolute bottom-[-5rem] right-[8rem] h-64 w-[24rem] rotate-[-19deg] rounded-[3rem] border border-white/30 bg-gradient-to-r from-white/10 via-blue-200/12 to-violet-200/12 backdrop-blur-[2px]" />
          <div className="absolute bottom-[-2rem] right-[-1rem] h-56 w-[20rem] rotate-[-19deg] rounded-[3rem] border border-white/35 bg-gradient-to-r from-white/12 via-violet-200/16 to-pink-200/12 backdrop-blur-[2px]" />
          <div className="relative z-10 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <div>
              <Badge>
                <Icon name="file" size={16} />
                {nb("Užitečné články k závěrečným pracím a studiu")}
              </Badge>
              <h2 className="mt-7 text-5xl font-semibold leading-[1.04] tracking-[-0.045em] text-slate-950 text-balance md:text-6xl">
                {nb("Blog jako druhý vstup: rychlá pomoc, vysvětlení pojmů a praktické návody")}
              </h2>
              <p className="mt-5 leading-7 text-slate-600">
                {nb("Kdo zatím nechce kupovat balíček, může začít článkem. Blog bude fungovat jako přehledný rozcestník k cílům práce, metodice, výzkumu, AI, rešerši i obhajobě.")}
              </p>
              <a href="#kontakt" className="mt-7 inline-flex items-center gap-2 rounded-full bg-blue-700 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-700/20 transition hover:bg-blue-800">
                Přejít na blog <Icon name="arrow" size={16} />
              </a>
            </div>
            <div className="rounded-[2.2rem] bg-slate-950 p-8 text-white shadow-2xl shadow-slate-950/25 md:p-10">
              <div className="flex h-full min-h-[320px] flex-col justify-between overflow-hidden rounded-[1.7rem] border border-white/10 bg-[radial-gradient(circle_at_18%_18%,rgba(96,165,250,0.38),transparent_33%),radial-gradient(circle_at_84%_18%,rgba(59,130,246,0.26),transparent_35%),linear-gradient(135deg,#07112f_0%,#0d2b75_48%,#071a45_100%)] p-7 shadow-inner">
                <div>
                  <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-3xl bg-white/[0.1] text-blue-100 ring-1 ring-white/15">
                    <Icon name="file" size={30} />
                  </div>
                  <h3 className="text-4xl font-semibold leading-[1.06] tracking-[-0.04em] text-balance">Užitečné články k závěrečným pracím a studiu</h3>
                  <p className="mt-5 max-w-xl text-base leading-6 text-slate-300 text-pretty">
                    Místo pro rychlé vysvětlení pojmů, krátké návody a praktické texty, když si člověk chce nejdřív něco projít sám.
                  </p>
                </div>
                <a href="#kontakt" className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-blue-50">
                  Přejít na blog <Icon name="arrow" size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="kontakt" className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="relative overflow-hidden rounded-[2.4rem] bg-slate-950 p-8 text-white shadow-2xl shadow-slate-950/20 md:p-12">
          <div className="absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(circle_at_70%_30%,rgba(37,99,235,0.35),transparent_38%),radial-gradient(circle_at_60%_80%,rgba(124,58,237,0.26),transparent_35%)]" />
          <div className="relative z-10 max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-200">Další krok</p>
            <h2 className="mt-4 text-5xl font-semibold leading-[1.04] tracking-[-0.045em] text-balance md:text-6xl">
              {nb("Vyber balíček, získej postup a přestaň se motat v bludišti")}
            </h2>
            <p className="mt-5 text-lg leading-7 text-slate-300 text-pretty">
              {nb("Hlavní volba je jednoduchá: koupit balíček, nebo si zatím projít užitečné články. Zbytek má jen pomoct poznat, že jste na správném místě.")}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="/balicky" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-slate-950 transition hover:bg-blue-50">
                Koupit balíček <Icon name="cart" size={17} />
              </a>
              <a href="#blog" className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/[0.08] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-white/[0.14]">
                Užitečné články
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-8 text-sm text-slate-500 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>© {currentYear} VŠ efektivně. Všechna práva vyhrazena.</p>
          <div className="flex flex-wrap gap-5">
            <a href="#uvod" className="hover:text-blue-700">Nahoru</a>
            <a href="#nabidka" className="hover:text-blue-700">Balíčky</a>
            <a href="#blog" className="hover:text-blue-700">Blog</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
