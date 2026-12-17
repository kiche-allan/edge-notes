import { credit, photoBg, photoUrl, type PhotoKey } from "@/lib/photos";
// Everything on the site that is not a post lives here. Edit freely; everything here is dummy content to swap for your own over time.

export const SITE = {
  name: "Edge Notes",
  author: "Allan",
  city: "Nairobi",
  tagline: "Notes from the edge of everything I love.",
  description:
    "Code and research, the gym, the guitar, the camera, the books I read, how I live and what's changing around us. One person, seven channels, written in Nairobi.",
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
  { id: "building-cozaik", num: "04", title: "Building Cozaik", dek: "A compiler that places one program across many devices, from first experiments to the published paper.", stops: ["How I am evaluating it", "Cozaik, explained", "What broke, and how I fixed it"] },
  { id: "python-migration-study", num: "05", title: "The Python 2 to 3 study", dek: "What 5,597 projects tell us about a decade-long migration, and how I checked my own scanner.", stops: ["The study, explained", "My scanner said 97 bugs. It had 6."] },
];

export const NOW = {
  updated: "Nov 2026",
  strip: "Learning Kubernetes · practising Come to the Altar on guitar · a push-pull-legs block at the gym",
  items: [
    { kind: "Learning", text: "Kubernetes from scratch: a three-month plan, written up as I go." },
    { kind: "Building", text: "Sauti ya Sheria, a Swahili voice-note bot on WhatsApp for questions about Kenyan data law." },
    { kind: "Researching", text: "Compiler-based approaches for optimising distributed systems: Cozaik and PRISM." },
    { kind: "Studying", text: "MSc in Data Science." },
    { kind: "Playing", text: "Come to the Altar by Elevation Worship, and Hear My Song, Lord by the Gaithers." },
    { kind: "Training", text: "Building muscle on a push-pull-legs split, five days a week." },
  ],
};

export const USES = [
  { group: "Hardware", items: [{ name: "Windows PC", note: "Main development machine" }, { name: "Canon EOS R50", note: "Photos and video for Lens" }, { name: "Fender semi-acoustic (6-string)", note: "My guitar for worship songs" }] },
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
    title: "Cozaik: a compiler for optimised distributed placement",
    meta: "Allan Kiche and Joannah Nanjekye · Carnegie Mellon University · 2026 · camera-ready",
    lab: { label: "Play Break the Network", href: "/lab#break-the-network" },
    plain: "You write several apps as ordinary Python, say which kind of device each part needs, and Cozaik decides where every piece runs across phones, edge boxes and cloud servers. When a device drops off, it moves the stranded pieces in about a millisecond.",
    why: "6–27% faster than constraint-only placement on small clusters and 34–71% faster on a 9-node cloud cluster, with zero constraint violations after failures.",
    pdf: "/papers/cozaik-kiche-nanjekye-2026.pdf",
    post: "/tech/cozaik-explained",
  },
  {
    tag: "Research · Empirical software engineering",
    title: "More than a decade in transition: the Python 2 to Python 3 migration",
    meta: "Allan Kiche · 2026 · 5,597 GitHub projects, a 40-pattern data-flow scanner",
    lab: { label: "Ask the notes about it", href: "/ask?q=Python%202%20to%203%20migration" },
    plain: "Python 3 broke old Python 2 code, and the switch took more than a decade. I studied 5,597 open-source projects to see who moved, how, and what is still broken. Most moved, slowly, and some 'finished' projects still hide bugs that only show up on the wrong input.",
    why: "About 87% migrated and activity peaked at the 2020 deadline, yet a scanner found 16 real defects in 10 projects that had already finished, including a silent latin-1 fallback in numpy, pandas and Django REST Framework.",
    pdf: "/papers/python-2-to-3-migration-kiche-2026.pdf",
    post: "/tech/python-2-to-3-what-is-still-broken",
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
export type SectionMeta = { kicker: string; headline: string; lede: string; about: string; feature: string; topics: string[]; photo?: PhotoKey };

export const SECTION_META: Record<"tech" | "health" | "music" | "lens" | "books" | "lifestyle" | "signals", SectionMeta> = {
  tech: {
    photo: "tech-servers",
    kicker: "Tech · code and research",
    headline: "Notes from the edge of the network.",
    lede: "Research on compiler-based approaches for optimising distributed systems, plus fintech, DevOps/SRE and the builds in between. Research you can read, and some you can play with.",
    about: "Research, builds, the Lab and the fail log.",
    feature: "Lab · Papers · Fail log",
    topics: ["Research", "Fintech", "Build log", "Kubernetes", "RAG"],
  },
  health: {
    photo: "gym-bench",
    kicker: "Health · the gym and everything around it",
    headline: "Lifting, running and eating like I mean it.",
    lede: "Blogs on training, food, recovery and staying well. Written by someone who also sits at a desk all day.",
    about: "The gym, food, runs and recovery.",
    feature: "Blogs",
    topics: ["Strength", "Running", "Food", "Recovery"],
  },
  music: {
    photo: "guitar-worship",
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
  books: {
    kicker: "Books · psychology and people",
    headline: "Books about why people do what they do.",
    lede: "Psychology, human nature and a bit of self-help. Honest reviews: what stuck, what I'd push back on, and who should read it.",
    about: "Psychology and self-help, reviewed honestly.",
    feature: "Shelf · Reviews",
    topics: ["Psychology", "Habits", "Philosophy"],
  },
  lifestyle: {
    photo: "nbo-skyline",
    kicker: "Lifestyle · how I live",
    headline: "Nairobi, routines, food and the in-between.",
    lede: "Photo essays, places worth knowing, and the habits that hold a busy week together.",
    about: "Nairobi, routines, places, food and faith.",
    feature: "Photo essays",
    topics: ["Nairobi", "Routines", "Food", "Travel", "Faith"],
  },
  signals: {
    photo: "tech-night",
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
    { k: "Guitar", v: "Fender semi-acoustic, 6-string" },
    { k: "Strings", v: "Elixir Nanoweb, 12–53" },
    { k: "Learning from", v: "Justin Guitar, chord charts and Sunday practice with the worship team" },
  ],
};

// Lifestyle
export const LIFESTYLE = {
  essays: [
    { kind: "Photo essay", title: "A weekend in Naivasha", dek: "Two days, one boat ride, and far too many hippos to count.", href: "/lifestyle/a-weekend-in-naivasha", tone: photoBg("naivasha-sunset", 1000, 0.55) },
    { kind: "Food", title: "What I eat in a week", dek: "", href: "/lifestyle/what-i-eat-in-a-week", tone: photoBg("food-prep", 600, 0.55) },
    { kind: "Nairobi", title: "Where I work from in Nairobi", dek: "", href: "/lifestyle/where-i-work-from-in-nairobi", tone: photoBg("tech-desk", 600, 0.55) },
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
export type Photo = { title: string; place: string; tag: "Nature" | "Wildlife" | "City" | "Landscape" | "Everyday"; ratio: string; tone: string; src?: string; credit?: string; exif: string; date: string };
export type Video = { title: string; place: string; date: string; length: string; tone: string; youtube?: string; clip?: string }; // clip: a short MP4 that loops muted in the reel

const R50 = "Canon EOS R50 · RF-S 18–45mm";

export const LENS = {
  camera: "Canon EOS R50",
  featured: { title: "Giraffe with the city behind", place: "Nairobi National Park", date: "29 Nov 2026", ratio: "16 / 8", tone: "#2A2E25", src: photoUrl("giraffe-city", 2000), credit: credit("giraffe-city"), tag: "Wildlife", exif: "Placeholder photo until mine go up" } as Photo,
  photos: [
    { title: "Fog in the forest", place: "Placeholder", tag: "Nature", ratio: "4 / 5", tone: "#2A2E25", src: photoUrl("mist-forest", 1400), credit: credit("mist-forest"), exif: "Placeholder photo until mine go up", date: "29 Nov 2026" },
    { title: "Golden hour on the hills", place: "Placeholder", tag: "Landscape", ratio: "3 / 2", tone: "#2A2E25", src: photoUrl("green-hills", 1400), credit: credit("green-hills"), exif: "Placeholder photo until mine go up", date: "22 Nov 2026" },
    { title: "Bird on a branch", place: "Placeholder", tag: "Wildlife", ratio: "1 / 1", tone: "#2A2E25", src: photoUrl("bird", 1400), credit: credit("bird"), exif: "Placeholder photo until mine go up", date: "16 Nov 2026" },
    { title: "Towers of the CBD", place: "Nairobi", tag: "City", ratio: "2 / 3", tone: "#2A2E25", src: photoUrl("nbo-towers", 1400), credit: credit("nbo-towers"), exif: "Placeholder photo until mine go up", date: "14 Nov 2026" },
    { title: "Trees under the fog", place: "Placeholder", tag: "Nature", ratio: "3 / 2", tone: "#2A2E25", src: photoUrl("mist-trees", 1400), credit: credit("mist-trees"), exif: "Placeholder photo until mine go up", date: "9 Nov 2026" },
    { title: "Giraffe at dusk", place: "Kenya", tag: "Wildlife", ratio: "4 / 5", tone: "#2A2E25", src: photoUrl("giraffe-sunset", 1400), credit: credit("giraffe-sunset"), exif: "Placeholder photo until mine go up", date: "2 Nov 2026" },
    { title: "Bridge into town", place: "Nairobi", tag: "City", ratio: "3 / 2", tone: "#2A2E25", src: photoUrl("nbo-bridge", 1400), credit: credit("nbo-bridge"), exif: "Placeholder photo until mine go up", date: "28 Oct 2026" },
    { title: "Zebras in the dry season", place: "Nairobi", tag: "Wildlife", ratio: "2 / 3", tone: "#2A2E25", src: photoUrl("zebra", 1400), credit: credit("zebra"), exif: "Placeholder photo until mine go up", date: "20 Oct 2026" },
    { title: "Morning light", place: "Placeholder", tag: "Everyday", ratio: "1 / 1", tone: "#2A2E25", src: photoUrl("mist-sun", 1400), credit: credit("mist-sun"), exif: "Placeholder photo until mine go up", date: "12 Oct 2026" },
  ] as Photo[],
  collections: [
    { title: "Foggy mornings", meta: "24 photos · 2026", tones: [photoBg("mist-forest", 700), photoBg("mist-trees", 400), photoBg("mist-sun", 400)] },
    { title: "Out in the parks", meta: "18 photos · 2026", tones: [photoBg("giraffe-acacia", 700), photoBg("elephants", 400), photoBg("zebra", 400)] },
    { title: "Nairobi after dark", meta: "15 photos · 2026", tones: [photoBg("nbo-night", 700), photoBg("nbo-towers", 400), photoBg("nbo-bridge", 400)] },
  ],
  film: { title: "A morning in Karura", place: "Karura Forest", date: "30 Nov 2026", length: "4:12", tone: photoBg("mist-forest", 1400, 0.35) } as Video,
  videos: [
    { title: "Rain on the Arboretum", place: "Arboretum", date: "18 Nov 2026", length: "1:20", tone: photoBg("mist-trees", 500, 0.35) },
    { title: "Night drive, Mombasa Road", place: "Mombasa Road", date: "6 Nov 2026", length: "0:58", tone: photoBg("nbo-night", 500, 0.35) },
    { title: "Birdsong in Karura", place: "Karura Forest", date: "25 Oct 2026", length: "2:05", tone: photoBg("bird", 500, 0.35) },
  ] as Video[],
  shorts: [
    { title: "Rain in Karura", place: "Karura", date: "Nov 2026", length: "0:15", tone: photoBg("mist-forest", 500, 0.35) },
    { title: "Matatu lights", place: "CBD", date: "Nov 2026", length: "0:22", tone: photoBg("nbo-towers", 500, 0.35) },
    { title: "Sunbird, slow-mo", place: "Arboretum", date: "Nov 2026", length: "0:18", tone: photoBg("bird", 500, 0.35) },
    { title: "Ngong at dusk", place: "Ngong Hills", date: "Oct 2026", length: "0:30", tone: photoBg("green-hills", 500, 0.35) },
    { title: "Morning traffic", place: "Thika Road", date: "Oct 2026", length: "0:12", tone: photoBg("nbo-bridge", 500, 0.35) },
  ] as Video[],
  gear: [
    { k: "Camera", v: "Canon EOS R50" },
    { k: "Lenses", v: "RF-S 18–45mm, RF 50mm f/1.8" },
    { k: "Editing", v: "Lightroom Mobile and DaVinci Resolve" },
  ],
  spots: ["Karura Forest", "Nairobi National Park", "Arboretum", "Ngong Hills", "CBD", "Kilimani"],
};

// Books: the shelf and reviews. Ratings and takes are placeholders until you write your own.
// Covers are drawn from title and author in the site's style (no copied artwork).
export type Book = {
  id: string; title: string; author: string; tag: "Psychology" | "Habits" | "Philosophy";
  status: "Reading" | "Finished" | "Up next"; rating?: number; color: string; ink: string;
  review?: string; // slug of the review post
  headline?: string; verdict?: string; stuck?: string; pushBack?: string; readIf?: string; read?: string; pages?: number; pairs?: string;
};

export const BOOKS = {
  nowReading: { id: "laws-of-human-nature", chapter: 9, chapters: 18, note: "So far: chapter 4 on character changed how I choose who to work with. Notes as I go.", notes: "people-never-do-something-just-once" },
  featured: "12-rules",
  yearCount: 6,
  shelf: [
    { id: "laws-of-human-nature", title: "The Laws of Human Nature", author: "Robert Greene", tag: "Psychology", status: "Reading", color: "#2A2520", ink: "#F2EDE3" },
    { id: "mere-christianity", title: "Mere Christianity", author: "C.S. Lewis", tag: "Philosophy", status: "Finished", color: "#1E2B45", ink: "#E9D9A8",
      review: "mere-christianity-ten-arguments", headline: "Mere Christianity: the ten arguments C.S. Lewis makes for the faith" },
    { id: "12-rules", title: "12 Rules for Life", author: "Jordan B. Peterson", tag: "Psychology", status: "Finished", rating: 4, color: "#E8DCC4", ink: "#1F1A14",
      review: "review-12-rules-for-life", headline: "12 Rules for Life: sort out your own room first",
      verdict: "Worth reading for the idea of taking responsibility before blaming the world. Long-winded in places.",
      stuck: "Compare yourself with who you were yesterday, not with someone else today. Small, honest improvements add up.",
      pushBack: "The chapters wander into long stories and mythology. A tighter book would hit harder.",
      readIf: "You're in your twenties, feel a bit stuck, and want a push towards discipline and meaning.",
      read: "Oct 2026", pages: 409, pairs: "Man's Search for Meaning" },
    { id: "mans-search", title: "Man's Search for Meaning", author: "Viktor E. Frankl", tag: "Philosophy", status: "Finished", rating: 5, color: "#3F5A4A", ink: "#F2EDE3",
      review: "review-mans-search-for-meaning", headline: "Man's Search for Meaning: the shortest book that changed the most" },
    { id: "atomic-habits", title: "Atomic Habits", author: "James Clear", tag: "Habits", status: "Finished", rating: 5, color: "#C9A46E", ink: "#1F1A14",
      review: "review-atomic-habits", headline: "Atomic Habits: why my gym streak finally stuck" },
    { id: "influence", title: "Influence", author: "Robert B. Cialdini", tag: "Psychology", status: "Finished", rating: 4, color: "#8A2E2B", ink: "#F2EDE3",
      review: "review-influence", headline: "Influence: I now see every sales trick in Nairobi" },
    { id: "48-laws", title: "The 48 Laws of Power", author: "Robert Greene", tag: "Psychology", status: "Finished", rating: 3, color: "#1F1A14", ink: "#C9A46E",
      review: "review-48-laws-of-power", headline: "The 48 Laws of Power: useful to recognise, not to live by" },
    { id: "thinking-fast", title: "Thinking, Fast and Slow", author: "Daniel Kahneman", tag: "Psychology", status: "Up next", color: "#2F5D62", ink: "#F2EDE3" },
    { id: "mindset", title: "Mindset", author: "Carol S. Dweck", tag: "Habits", status: "Up next", color: "#6B3A5B", ink: "#F2EDE3" },
  ] as Book[],
};
