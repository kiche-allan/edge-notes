// Everything on the site that is not a post lives here. Edit freely; [brackets] are placeholders.

export const SITE = {
  name: "Edge Notes",
  author: "Allan",
  city: "Nairobi",
  tagline: "Notes from the edge of everything I love.",
  description:
    "Code and research, the gym, the guitar, how I live and what's changing around us. One person, five channels, written in Nairobi.",
  ussdCode: "*384*[code]#",
  smsShortcode: "[shortcode]",
  // Paste a Calendly / Cal.com link here to switch on the "Book a slot" button.
  bookingUrl: "",
};

export type Series = { id: string; num: string; title: string; dek: string; stops: string[] };

export const SERIES: Series[] = [
  { id: "scheduling-at-the-edge", num: "01", title: "Scheduling at the edge", dek: "From one scheduler to many: the ideas behind PRISM.", stops: ["Why one scheduler isn't enough", "[Part 2]", "[Part 3]", "[Part 4]"] },
  { id: "kubernetes-from-zero", num: "02", title: "Kubernetes from zero", dek: "Three months, one cluster, every mistake written down.", stops: ["The plan", "[Part 2]", "[Part 3]", "[Part 4]", "[Part 5]", "[Part 6]"] },
  { id: "building-sauti-ya-sheria", num: "03", title: "Building Sauti ya Sheria", dek: "A Swahili voice assistant for Kenyan data law, end to end.", stops: ["[Part 1]", "Answering out loud on WhatsApp", "[Part 3]"] },
];

export const NOW = {
  updated: "Nov 2026",
  strip: "Learning Kubernetes · practising [song] on guitar · [current training block] at the gym",
  items: [
    { kind: "Learning", text: "Kubernetes from scratch: a three-month plan, written up as I go." },
    { kind: "Building", text: "Sauti ya Sheria, a Swahili voice-note bot on WhatsApp for questions about Kenyan data law." },
    { kind: "Researching", text: "Multi-coordinator RL for task placement at the vehicular edge." },
    { kind: "Studying", text: "MSc in Data Science." },
    { kind: "Playing", text: "[What you're learning on guitar right now.]" },
    { kind: "Training", text: "[Your current health or fitness focus.]" },
  ],
};

export const USES = [
  { group: "Hardware", items: [{ name: "Windows PC", note: "Main development machine" }, { name: "[Guitar]", note: "[note]" }] },
  { group: "Editor & terminal", items: [{ name: "[Editor]", note: "[note]" }, { name: "[Terminal]", note: "[note]" }] },
  { group: "Research stack", items: [{ name: "SUMO", note: "Vehicular traffic simulation" }, { name: "Lightning AI", note: "Experiment runs" }] },
  { group: "Build stack", items: [{ name: "FastAPI · FAISS · Ollama", note: "RAG services" }, { name: "Next.js · PostgreSQL", note: "Web apps, including this one" }, { name: "Docker · Kubernetes · Terraform", note: "Infrastructure" }] },
];

export const SHELF = [
  { kind: "Paper", status: "Reading", title: "[Paper title]", note: "[The line you would underline.]", spine: "#B4472B" },
  { kind: "Book", status: "Finished", title: "[Book title]", note: "[The line you would underline.]", spine: "#3F5A4A" },
  { kind: "Book", status: "Up next", title: "[Book title]", note: "[Why it is next.]", spine: "#7A5C1F" },
  { kind: "Paper", status: "Finished", title: "[Paper title]", note: "[The line you would underline.]", spine: "#1F1A14" },
];

export const PAPERS = [
  {
    tag: "Research report · Carnegie Mellon",
    title: "PRISM: multi-coordinator reinforcement learning for IoT task placement",
    meta: "With [co-authors] · [year] · GNN-based RL, SUMO vehicular simulations",
    lab: { label: "Play Place the Task", href: "/lab#place-the-task" },
    plain: "When cars keep moving, one central scheduler is always a step behind. PRISM splits the job across several coordinators that each learn where to send tasks, and they work together.",
    why: "Faster, steadier placement for connected vehicles and IoT devices at the network edge.",
    pdf: "",
  },
  {
    tag: "Research · Carnegie Mellon",
    title: "Cozaik: a distributed dataflow compiler",
    meta: "[Authors] · [year] · QPF evaluation, contention detection",
    lab: { label: "Play Break the Network", href: "/lab#break-the-network" },
    plain: "A compiler that takes one program and splits it across many machines. The work here is measuring it honestly, and spotting when the pieces start fighting over the same resources.",
    why: "Distributed programs that are easier to write and easier to trust.",
    pdf: "",
  },
];

export type FailStatus = "post" | "stuck" | "abandoned";

export const FAILS: { num: string; project: string; date: string; title: string; tried: string; happened: string; learned: string; status: FailStatus }[] = [
  { num: "001", project: "[Project]", date: "[Month Year]", title: "[What you expected to work]", tried: "[The approach, in one or two sentences.]", happened: "[What actually happened, with the number or error if you have it.]", learned: "[What you would do differently.]", status: "post" },
];

export const ISSUES: { title: string; date: string; href: string }[] = [];

// ---------------------------------------------------------------------------
// The five sections. Copy for each section page lives here.
export type SectionMeta = { kicker: string; headline: string; lede: string; about: string; feature: string; topics: string[] };

export const SECTION_META: Record<"tech" | "health" | "music" | "lifestyle" | "signals", SectionMeta> = {
  tech: {
    kicker: "Tech · code and research",
    headline: "Notes from the edge of the network.",
    lede: "Distributed systems, reinforcement learning, RAG and the builds in between. Research you can read, and some you can play with.",
    about: "Research, builds, the Lab and the fail log.",
    feature: "Lab · Papers · Fail log",
    topics: ["Research", "Build log", "Kubernetes", "RAG"],
  },
  health: {
    kicker: "Health · the gym and everything around it",
    headline: "Lifting, running and eating like I mean it.",
    lede: "Training logs, what I eat, what's working and what isn't. Written by someone who also sits at a desk all day.",
    about: "The gym, food, runs and recovery.",
    feature: "Training log",
    topics: ["Strength", "Running", "Food", "Recovery"],
  },
  music: {
    kicker: "Music · guitar",
    headline: "Learning the guitar, one song at a time.",
    lede: "The songs I'm working on, recordings week by week, the chords that fought back and the gear that helped.",
    about: "Guitar: songs I'm learning, covers, gear.",
    feature: "Now practising",
    topics: ["Learning", "Covers", "Technique", "Gear"],
  },
  lifestyle: {
    kicker: "Lifestyle · how I live",
    headline: "Nairobi, routines, food and the in-between.",
    lede: "Photo essays, places worth knowing, and the habits that hold a busy week together.",
    about: "Nairobi, routines, places, food and faith.",
    feature: "Photo essays",
    topics: ["Nairobi", "Routines", "Food", "Travel", "Faith"],
  },
  signals: {
    kicker: "Signals · emerging issues",
    headline: "What's changing, and what I make of it.",
    lede: "Short takes on AI, Kenya, work and money. Each one says where I stand, and I come back later to mark whether I was right.",
    about: "Emerging issues: AI, Kenya, work, what's next.",
    feature: "Takes with a stance",
    topics: ["AI", "Kenya", "Work", "Money"],
  },
};

// Health: the training log. Update weekly.
export const HEALTH = {
  weekOf: "[date]",
  block: "[programme], week [n] of [n]",
  week: [
    { day: "Mon", label: "[Push]", detail: "[Bench, OHP, dips]", train: true },
    { day: "Tue", label: "Rest", detail: "Walk", train: false },
    { day: "Wed", label: "[Pull]", detail: "[Rows, pull-ups]", train: true },
    { day: "Thu", label: "Rest", detail: "", train: false },
    { day: "Fri", label: "[Legs]", detail: "[Squat, RDL]", train: true },
    { day: "Sat", label: "[Run]", detail: "[5 km easy]", train: true },
    { day: "Sun", label: "Rest", detail: "", train: false },
  ],
  stats: [
    { value: "[n]", label: "week streak" },
    { value: "[n]/4", label: "sessions this week" },
    { value: "[n] km", label: "run this month" },
  ],
  prs: [
    { lift: "Squat", when: "[date]", value: "[kg]" },
    { lift: "Bench press", when: "[date]", value: "[kg]" },
    { lift: "Deadlift", when: "[date]", value: "[kg]" },
    { lift: "5 km run", when: "[date]", value: "[mm:ss]" },
  ],
  plate: "[What I'm eating this block, in one line]",
  goal: { text: "[Your goal for this block]", progress: 45, note: "[Progress line]" },
};

// Music: what's on the stand right now. `recording` is a URL to an mp3/m4a (e.g. in /public/audio).
export const MUSIC = {
  week: "[n]",
  song: "[Song title]",
  artist: "[Artist]",
  details: "capo [n] · [tempo] bpm · [strumming pattern]",
  chords: ["[Am]", "[F]", "[C]", "[G]"],
  recording: "",
  streakDays: "[n]",
  // Last 28 days, 0 (none) to 3 (long session), oldest first.
  streak: [0, 2, 3, 1, 0, 2, 3, 3, 1, 0, 2, 2, 3, 1, 0, 1, 3, 2, 2, 0, 1, 3, 3, 2, 1, 0, 2, 3],
  songs: [
    { title: "[Song]", artist: "[Artist]", when: "[Month]", level: "Learning" },
    { title: "[Song]", artist: "[Artist]", when: "[Month]", level: "Comfortable" },
    { title: "[Song]", artist: "[Artist]", when: "[Month]", level: "Performed" },
  ],
  gear: [
    { k: "Guitar", v: "[make and model]" },
    { k: "Strings", v: "[brand, gauge]" },
    { k: "Learning from", v: "[teacher, app or channel]" },
  ],
};

// Lifestyle
export const LIFESTYLE = {
  essays: [
    { kind: "Photo essay", title: "[A weekend in ...]", dek: "[One line on the essay.]", href: "", tone: "#C9B48A" },
    { kind: "Food", title: "[What I eat in a week]", dek: "", href: "", tone: "#D8C9A8" },
    { kind: "Travel", title: "[A trip outside Nairobi]", dek: "", href: "", tone: "#B7A07A" },
  ],
  places: [
    { kind: "Coffee", name: "[Café name]", why: "[Why you go there]" },
    { kind: "Food", name: "[Restaurant]", why: "[What to order]" },
    { kind: "Outdoors", name: "[Park or trail]", why: "[When to go]" },
    { kind: "Work", name: "[Where you work from]", why: "[Why it works]" },
  ],
  day: [
    { t: "[6:00]", what: "[Morning routine]" },
    { t: "[7:00]", what: "[Gym]" },
    { t: "[9:00]", what: "[Research and deep work]" },
    { t: "[18:00]", what: "[Guitar practice]" },
    { t: "[21:00]", what: "[Wind down]" },
  ],
};

// Signals: each take states a stance and a date to come back and mark it.
export type Stance = "Watching" | "Optimistic" | "Worried";
export type Verdict = "open" | "right" | "wrong";
export const SIGNALS: { topic: string; date: string; stance: Stance; revisit: string; verdict: Verdict; title: string; take: string; mind: string; slug?: string }[] = [
  { topic: "AI", date: "[Date]", stance: "Watching", revisit: "[Date]", verdict: "open", title: "[Emerging issue headline]", take: "[Where you stand.]", mind: "[The evidence that would change it.]" },
  { topic: "Kenya", date: "[Date]", stance: "Optimistic", revisit: "[Date]", verdict: "open", title: "[Emerging issue headline]", take: "[Where you stand.]", mind: "[The evidence that would change it.]" },
  { topic: "Work", date: "[Date]", stance: "Worried", revisit: "[Date]", verdict: "open", title: "[Emerging issue headline]", take: "[Where you stand.]", mind: "[The evidence that would change it.]" },
];
