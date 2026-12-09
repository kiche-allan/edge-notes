// Everything on the site that is not a post lives here. Edit freely; everything here is dummy content to swap for your own over time.

export const SITE = {
  name: "Edge Notes",
  author: "Allan",
  city: "Nairobi",
  tagline: "Notes from the edge of everything I love.",
  description:
    "Code and research, the gym, the guitar, the camera, how I live and what's changing around us. One person, six channels, written in Nairobi.",
  ussdCode: "*384*123#",
  smsShortcode: "22384",
  // Paste a Calendly / Cal.com link here to switch on the "Book a slot" button.
  bookingUrl: "",
};

export type Series = { id: string; num: string; title: string; dek: string; stops: string[] };

export const SERIES: Series[] = [
  { id: "scheduling-at-the-edge", num: "01", title: "Scheduling at the edge", dek: "From one scheduler to many: the ideas behind PRISM.", stops: ["Why one scheduler isn't enough", "How the coordinators talk", "Training on a moving map", "What PRISM got wrong"] },
  { id: "kubernetes-from-zero", num: "02", title: "Kubernetes from zero", dek: "Three months, one cluster, every mistake written down.", stops: ["The plan", "Pods, by hand", "Networking without tears", "Storage that survives", "Helm and GitOps", "What month three taught me"] },
  { id: "building-sauti-ya-sheria", num: "03", title: "Building Sauti ya Sheria", dek: "A Swahili voice assistant for Kenyan data law, end to end.", stops: ["Chunking the Data Protection Act", "Answering out loud on WhatsApp", "Testing with real voice notes"] },
];

export const NOW = {
  updated: "Nov 2026",
  strip: "Learning Kubernetes · practising Come to the Altar on guitar · a push-pull-legs block at the gym",
  items: [
    { kind: "Learning", text: "Kubernetes from scratch: a three-month plan, written up as I go." },
    { kind: "Building", text: "Sauti ya Sheria, a Swahili voice-note bot on WhatsApp for questions about Kenyan data law." },
    { kind: "Researching", text: "Multi-coordinator RL for task placement at the vehicular edge." },
    { kind: "Studying", text: "MSc in Data Science." },
    { kind: "Playing", text: "Come to the Altar by Elevation Worship, and Hear My Song, Lord by the Gaithers." },
    { kind: "Training", text: "Building muscle on a push-pull-legs split, five days a week." },
  ],
};

export const USES = [
  { group: "Hardware", items: [{ name: "Windows PC", note: "Main development machine" }, { name: "Canon EOS R50", note: "Photos and video for Lens" }, { name: "Yamaha F310", note: "First acoustic guitar" }] },
  { group: "Editor & terminal", items: [{ name: "VS Code", note: "With the Claude Code extension" }, { name: "Windows Terminal + WSL", note: "Ubuntu for everything server-side" }] },
  { group: "Research stack", items: [{ name: "SUMO", note: "Vehicular traffic simulation" }, { name: "Lightning AI", note: "Experiment runs" }] },
  { group: "Build stack", items: [{ name: "FastAPI · FAISS · Ollama", note: "RAG services" }, { name: "Next.js · PostgreSQL", note: "Web apps, including this one" }, { name: "Docker · Kubernetes · Terraform", note: "Infrastructure" }] },
];

export const SHELF = [
  { kind: "Paper", status: "Reading", title: "Attention Is All You Need", note: "The dominant sequence models are based on complex recurrent or convolutional networks. We propose a new simple network architecture.", spine: "#B4472B" },
  { kind: "Book", status: "Finished", title: "Designing Data-Intensive Applications", note: "Reliability means continuing to work correctly, even when things go wrong.", spine: "#3F5A4A" },
  { kind: "Book", status: "Up next", title: "The Pragmatic Programmer", note: "Recommended by three people in one month. That is a sign.", spine: "#7A5C1F" },
  { kind: "Paper", status: "Finished", title: "Borg, Omega, and Kubernetes", note: "Lessons learned from three container-management systems over a decade.", spine: "#1F1A14" },
];

export const PAPERS = [
  {
    tag: "Research report · Carnegie Mellon",
    title: "PRISM: multi-coordinator reinforcement learning for IoT task placement",
    meta: "With the CMU edge computing group · 2026 · GNN-based RL, SUMO vehicular simulations",
    lab: { label: "Play Place the Task", href: "/lab#place-the-task" },
    plain: "When cars keep moving, one central scheduler is always a step behind. PRISM splits the job across several coordinators that each learn where to send tasks, and they work together.",
    why: "Faster, steadier placement for connected vehicles and IoT devices at the network edge.",
    pdf: "",
  },
  {
    tag: "Research · Carnegie Mellon",
    title: "Cozaik: a distributed dataflow compiler",
    meta: "CMU research team · 2026 · QPF evaluation, contention detection",
    lab: { label: "Play Break the Network", href: "/lab#break-the-network" },
    plain: "A compiler that takes one program and splits it across many machines. The work here is measuring it honestly, and spotting when the pieces start fighting over the same resources.",
    why: "Distributed programs that are easier to write and easier to trust.",
    pdf: "",
  },
];

export type FailStatus = "post" | "stuck" | "abandoned";

export const FAILS: { num: string; project: string; date: string; title: string; tried: string; happened: string; learned: string; status: FailStatus }[] = [
  { num: "003", project: "Compliance RAG", date: "Oct 2026", title: "Caching embeddings in Redis", tried: "Cached every chunk embedding in Redis so repeat questions would be instant.", happened: "Memory hit 3 GB within a day and the free tier evicted half the cache. Answers got slower, not faster.", learned: "Cache the answers to common questions, not the embeddings. FAISS on disk was already fast enough.", status: "post" },
  { num: "002", project: "PRISM", date: "Aug 2026", title: "Training PRISM overnight on a CPU studio", tried: "Left a 500-episode training run on a CPU-only Lightning AI studio overnight.", happened: "Twelve hours later it had finished 61 episodes. The SUMO simulation, not the model, was the bottleneck.", learned: "Profile first. Run SUMO headless with fewer vehicles while tuning, then scale up on a GPU.", status: "stuck" },
  { num: "001", project: "Kubernetes", date: "Oct 2026", title: "One-click Kubernetes from a tutorial", tried: "Ran a copy-paste script that promised a full cluster in five minutes.", happened: "It worked, and I understood none of it. When a pod crashed I could not tell why.", learned: "Build it by hand first. Kubernetes the Hard Way, then the shortcuts.", status: "abandoned" },
];

export const ISSUES: { title: string; date: string; href: string }[] = [];

// ---------------------------------------------------------------------------
// The five sections. Copy for each section page lives here.
export type SectionMeta = { kicker: string; headline: string; lede: string; about: string; feature: string; topics: string[] };

export const SECTION_META: Record<"tech" | "health" | "music" | "lens" | "lifestyle" | "signals", SectionMeta> = {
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
    lede: "Blogs on training, food, recovery and staying well. Written by someone who also sits at a desk all day.",
    about: "The gym, food, runs and recovery.",
    feature: "Blogs",
    topics: ["Strength", "Running", "Food", "Recovery"],
  },
  music: {
    kicker: "Music · worship guitar",
    headline: "Learning the guitar, one worship song at a time.",
    lede: "Worship songs from Elevation, Hillsong and the Gaithers, a few Kenyan classics, recordings week by week and the chords that fought back.",
    about: "Worship guitar: songs I'm learning, covers, gear.",
    feature: "Now practising",
    topics: ["Learning", "Worship", "Covers", "Technique", "Gear"],
  },
  lens: {
    kicker: "Lens · photography and video",
    headline: "Nairobi, through my lens.",
    lede: "Nature, streets and whatever catches my eye. Photos and short films, shot on a Canon EOS R50 and posted as I go.",
    about: "Photos and short films: nature and Nairobi.",
    feature: "Gallery · Films",
    topics: ["Nature", "Wildlife", "City", "Landscape"],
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

// Music: what's on the stand right now. `recording` is a URL to an mp3/m4a (e.g. in /public/audio).
export const MUSIC = {
  week: "2",
  song: "Come to the Altar",
  artist: "Elevation Worship",
  // Key, tempo and chords are placeholders: swap in the ones from your chart.
  details: "key of G · 68 bpm · D DU UDU",
  chords: ["G", "D", "Em", "C"],
  also: { song: "Hear My Song, Lord", artist: "Gaither" },
  recording: "",
  streakDays: "12",
  // Last 28 days, 0 (none) to 3 (long session), oldest first.
  streak: [0, 2, 3, 1, 0, 2, 3, 3, 1, 0, 2, 2, 3, 1, 0, 1, 3, 2, 2, 0, 1, 3, 3, 2, 1, 0, 2, 3],
  songs: [
    { title: "Come to the Altar", artist: "Elevation Worship", when: "Dec 2026", level: "Learning" },
    { title: "Hear My Song, Lord", artist: "Gaither", when: "Dec 2026", level: "Learning" },
    { title: "Malaika", artist: "Fadhili William", when: "Nov 2026", level: "Comfortable" },
    { title: "Amazing Grace", artist: "Traditional", when: "Sep 2026", level: "Performed" },
  ],
  // Readers vote for the next song. The id is what gets stored in the database, so don't change it once votes exist.
  upNext: [
    { id: "what-a-beautiful-name", title: "What a Beautiful Name", artist: "Hillsong Worship", why: "Big chorus, gentle verses. A good test of dynamics." },
    { id: "because-he-lives", title: "Because He Lives", artist: "Bill & Gloria Gaither", why: "A hymn every Kenyan church knows. Three chords to start." },
    { id: "cornerstone", title: "Cornerstone", artist: "Hillsong Worship", why: "Hymn verses and a modern chorus. Good for steady strumming." },
    { id: "he-touched-me", title: "He Touched Me", artist: "Bill Gaither", why: "Slow and simple, for learning to sing and play at once." },
  ],
  gear: [
    { k: "Guitar", v: "Yamaha F310" },
    { k: "Strings", v: "Elixir Nanoweb, 12–53" },
    { k: "Learning from", v: "Justin Guitar, chord charts and Sunday practice with the worship team" },
  ],
};

// Lifestyle
export const LIFESTYLE = {
  essays: [
    { kind: "Photo essay", title: "A weekend in Naivasha", dek: "Two days, one boat ride, and far too many hippos to count.", href: "/notes/a-weekend-in-naivasha", tone: "#C9B48A" },
    { kind: "Food", title: "What I eat in a week", dek: "", href: "/notes/what-i-eat-in-a-week", tone: "#D8C9A8" },
    { kind: "Nairobi", title: "Where I work from in Nairobi", dek: "", href: "/notes/where-i-work-from-in-nairobi", tone: "#B7A07A" },
  ],
  places: [
    { kind: "Coffee", name: "Spring Valley Coffee", why: "Quiet mornings and a proper flat white" },
    { kind: "Food", name: "Mama Oliech", why: "The fried tilapia with ugali, every time" },
    { kind: "Outdoors", name: "Karura Forest", why: "Early, before 8am, for the light and the quiet" },
    { kind: "Work", name: "Nairobi Garage, Westlands", why: "Fast Wi-Fi and the power never goes" },
  ],
  day: [
    { t: "5:30", what: "Up, water, ten minutes of reading" },
    { t: "6:00", what: "Gym" },
    { t: "8:30", what: "Research and deep work" },
    { t: "18:30", what: "Guitar practice" },
    { t: "21:30", what: "Wind down, phone away" },
  ],
};

// Signals: each take states a stance and a date to come back and mark it.
export type Stance = "Watching" | "Optimistic" | "Worried";
export type Verdict = "open" | "right" | "wrong";
export const SIGNALS: { topic: string; date: string; stance: Stance; revisit: string; verdict: Verdict; title: string; take: string; mind: string; slug?: string }[] = [
  { topic: "AI", date: "Nov 2026", stance: "Watching", revisit: "Nov 2027", verdict: "open", title: "What AI agents mean for junior devs in Kenya", take: "Entry-level coding work will shrink, but people who can check and steer agents will be in demand.", mind: "If Nairobi firms keep hiring juniors at the same rate through 2027.", slug: "ai-agents-junior-devs-kenya" },
  { topic: "Money", date: "Oct 2026", stance: "Optimistic", revisit: "Oct 2027", verdict: "open", title: "Mobile money's next ten years", take: "The next wave is credit and savings built on M-Pesa data, not more ways to send money.", mind: "If digital lenders keep their current default rates and regulators tighten further.", slug: "mobile-moneys-next-ten-years" },
  { topic: "Kenya", date: "Sep 2026", stance: "Worried", revisit: "Sep 2027", verdict: "open", title: "Data protection is still mostly paperwork", take: "Most Kenyan firms register with the ODPC and stop there. Enforcement has to bite before habits change.", mind: "A run of public penalties that change how mid-sized firms handle data.", slug: "data-protection-still-paperwork" },
];

// Lens: photography and video.
// Photos: put the file in public/photos/ and set src: "/photos/karura-mist.jpg". Until then the tone gradient stands in.
// Videos: upload to YouTube and paste the video id (the part after watch?v=) into youtube.
export type Photo = { title: string; place: string; tag: "Nature" | "Wildlife" | "City" | "Landscape" | "Everyday"; ratio: string; tone: string; src?: string; exif: string; date: string };
export type Video = { title: string; place: string; date: string; length: string; tone: string; youtube?: string };

const R50 = "Canon EOS R50 · RF-S 18–45mm";

export const LENS = {
  camera: "Canon EOS R50",
  featured: { title: "Morning mist over Karura", place: "Karura Forest, Nairobi", date: "29 Nov 2026", ratio: "16 / 8", tone: "linear-gradient(180deg, #8FA3A8 0%, #A8B49A 45%, #4F6B47 70%, #2F4230 100%)", tag: "Nature", exif: `${R50} · f/5.6 · 1/250s · ISO 200` } as Photo,
  photos: [
    { title: "Morning mist", place: "Karura Forest, Nairobi", tag: "Nature", ratio: "4 / 5", tone: "linear-gradient(180deg, #9AA89A, #5F7A5C)", exif: `${R50} · f/4.5 · 1/160s · ISO 400`, date: "29 Nov 2026" },
    { title: "Golden hour", place: "Ngong Hills", tag: "Landscape", ratio: "3 / 2", tone: "linear-gradient(180deg, #D9B77E, #8C6A3E 60%, #4B3A25)", exif: `${R50} · f/8 · 1/320s · ISO 100`, date: "22 Nov 2026" },
    { title: "Sunbird", place: "Arboretum, Nairobi", tag: "Wildlife", ratio: "1 / 1", tone: "linear-gradient(135deg, #4F6B47, #2F4230)", exif: "Canon EOS R50 · RF 50mm f/1.8 · f/2.8 · 1/1000s · ISO 800", date: "16 Nov 2026" },
    { title: "City lights", place: "CBD, Nairobi", tag: "City", ratio: "2 / 3", tone: "linear-gradient(180deg, #1E2530, #3A4558 70%, #D9B77E)", exif: `${R50} · f/4 · 1/30s · ISO 3200`, date: "14 Nov 2026" },
    { title: "Rain on leaves", place: "Karura Forest, Nairobi", tag: "Nature", ratio: "3 / 2", tone: "linear-gradient(180deg, #6F8A6A, #3E5A3B)", exif: "Canon EOS R50 · RF 50mm f/1.8 · f/2 · 1/500s · ISO 400", date: "9 Nov 2026" },
    { title: "Giraffes at dusk", place: "Nairobi National Park", tag: "Wildlife", ratio: "4 / 5", tone: "linear-gradient(180deg, #C9A46E, #7A5C3A 70%, #3A2E22)", exif: `${R50} · f/5.6 · 1/500s · ISO 1600`, date: "2 Nov 2026" },
    { title: "Matatu blur", place: "Moi Avenue, Nairobi", tag: "City", ratio: "3 / 2", tone: "linear-gradient(90deg, #8C3A2B, #D9B77E 50%, #2E3A4A)", exif: `${R50} · f/11 · 1/8s · ISO 100`, date: "28 Oct 2026" },
    { title: "Jacaranda season", place: "Upper Hill, Nairobi", tag: "Nature", ratio: "2 / 3", tone: "linear-gradient(180deg, #8E7BB5, #5A4A7A 70%, #3A3245)", exif: `${R50} · f/4 · 1/400s · ISO 200`, date: "20 Oct 2026" },
    { title: "Morning light", place: "Kilimani, Nairobi", tag: "Everyday", ratio: "1 / 1", tone: "linear-gradient(135deg, #E2D6BC, #A89878)", exif: "Canon EOS R50 · RF 50mm f/1.8 · f/2.8 · 1/250s · ISO 200", date: "12 Oct 2026" },
  ] as Photo[],
  collections: [
    { title: "Karura mornings", meta: "24 photos · 2026", tones: ["linear-gradient(180deg, #9AA89A, #5F7A5C)", "#6F8A6A", "#3E5A3B"] },
    { title: "Rainy season", meta: "18 photos · 2026", tones: ["linear-gradient(180deg, #7D8A8E, #4A5558)", "#5F6B6E", "#9AA5A8"] },
    { title: "Nairobi after dark", meta: "15 photos · 2026", tones: ["linear-gradient(180deg, #1E2530, #3A4558)", "#D9B77E", "#2E3A4A"] },
  ],
  film: { title: "A morning in Karura", place: "Karura Forest", date: "30 Nov 2026", length: "4:12", tone: "linear-gradient(160deg, #3E4C3A, #6F7F5E 55%, #2A2E25)" } as Video,
  videos: [
    { title: "Rain on the Arboretum", place: "Arboretum", date: "18 Nov 2026", length: "1:20", tone: "linear-gradient(160deg, #6F7F5E, #2A2E25)" },
    { title: "Night drive, Mombasa Road", place: "Mombasa Road", date: "6 Nov 2026", length: "0:58", tone: "linear-gradient(160deg, #3A4558, #12110F)" },
    { title: "Birdsong in Karura", place: "Karura Forest", date: "25 Oct 2026", length: "2:05", tone: "linear-gradient(160deg, #C9A46E, #4B3A25)" },
  ] as Video[],
  shorts: [
    { title: "Rain in Karura", place: "Karura", date: "Nov 2026", length: "0:15", tone: "linear-gradient(180deg, #9AA89A, #3E5A3B)" },
    { title: "Matatu lights", place: "CBD", date: "Nov 2026", length: "0:22", tone: "linear-gradient(180deg, #D9B77E, #4B3A25)" },
    { title: "Sunbird, slow-mo", place: "Arboretum", date: "Nov 2026", length: "0:18", tone: "linear-gradient(180deg, #8E7BB5, #3A3245)" },
    { title: "Ngong at dusk", place: "Ngong Hills", date: "Oct 2026", length: "0:30", tone: "linear-gradient(180deg, #3A4558, #1E2530)" },
    { title: "Morning traffic", place: "Thika Road", date: "Oct 2026", length: "0:12", tone: "linear-gradient(180deg, #6F8A6A, #2F4230)" },
  ] as Video[],
  gear: [
    { k: "Camera", v: "Canon EOS R50" },
    { k: "Lenses", v: "RF-S 18–45mm, RF 50mm f/1.8" },
    { k: "Editing", v: "Lightroom Mobile and DaVinci Resolve" },
  ],
  spots: ["Karura Forest", "Nairobi National Park", "Arboretum", "Ngong Hills", "CBD", "Kilimani"],
};
