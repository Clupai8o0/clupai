export type Product = {
  slug: string;
  name: string;
  line: string;
  status: "released" | "in-work";
  /** Short label for what it costs or how it’s offered. Never a build price. */
  badge: string;
  /** When we started, or when it came out. */
  since: string;
  /** What a stranger can do right now, if anything. */
  link?: { href: string; label: string };
  caseSlug?: string;
  image?: { src: string; alt: string };
  /** Large line for a product with no public screens to show. */
  poster?: string;
  /** Show its picture sharp even while it’s in the works: a diagram, brand art or its public page, not an unfinished screen. */
  clear?: boolean;
  /** Its colour class: tone-blue, tone-red and so on, in inner.css. */
  tone: string;
};

export const products: Product[] = [
  {
    slug: "tempo",
    tone: "tone-blue",
    name: "Tempo",
    line: "Log your workouts, see your progress, and let Claude or ChatGPT read and log them for you.",
    status: "released",
    badge: "Free",
    since: "Live since Aug 2026",
    link: { href: "https://tempo.clupai.com", label: "Open Tempo" },
    caseSlug: "tempo",
    image: { src: "/products/tempo/dashboard.webp", alt: "Tempo’s dashboard." },
  },
  {
    slug: "digest",
    tone: "tone-red",
    name: "Digest",
    line: "One list for everything your AI bots need from you. You answer, and the bot that asked does the work.",
    status: "released",
    badge: "Free",
    since: "Live since Dec 2026",
    link: { href: "https://digest.clupai.com", label: "Open Digest" },
    caseSlug: "digest",
    image: { src: "/products/digest/mac-list.webp", alt: "Digest on a Mac, with sample data: seven things waiting, and a draft reply open." },
  },
  {
    slug: "slowsky",
    tone: "tone-navy",
    name: "Slowsky",
    line: "Pick a patch of sky and watch it change, in real pictures from a NASA space telescope.",
    status: "released",
    badge: "Free, open source",
    since: "Live since Nov 2026",
    link: { href: "https://slowsky.clupai.com", label: "Open Slowsky" },
    caseSlug: "slowsky",
    image: { src: "/work/slowsky/hero.webp", alt: "Slowsky showing Barnard’s Star in a NASA SPHEREx picture." },
  },
  {
    slug: "clearroll",
    tone: "tone-yellow",
    name: "Clearroll",
    line: "An Android and iPhone app for clearing out your photos: swipe to bin or keep, sort into folders, and remove near-duplicates.",
    status: "in-work",
    badge: "Coming soon",
    since: "Started Nov 2026. Version 1.0 is built and not in the app stores yet",
    clear: true,
    link: { href: "https://clearroll.clupai.com", label: "See Clearroll" },
    caseSlug: "clearroll",
    image: { src: "/products/clearroll/banner.webp", alt: "The Clearroll name on lime green, with a receipt, a blurry photo, a lake and a dog around it." },
  },
  {
    slug: "acknowledgement-force",
    tone: "tone-red",
    name: "Acknowledgement Force",
    line: "Blocks your Mac until you read your own rules and name what matters today.",
    status: "in-work",
    badge: "Free, v0.3",
    since: "v0.3 out May 2026. New Mac, iPhone and Android apps are built and not released yet",
    link: { href: "https://force.clupai.com", label: "Open Acknowledgement Force" },
    caseSlug: "acknowledgement-force",
    image: { src: "/products/force/desktop.webp", alt: "The Acknowledgement Force home page." },
  },
  {
    slug: "cstack",
    tone: "tone-paper",
    name: "cstack",
    line: "Keeps several AI coding tools from clashing, and cuts what they cost to run.",
    status: "in-work",
    badge: "Open source, for developers",
    since: "Public since Oct 2026, still in development",
    clear: true,
    link: { href: "https://github.com/Clupai8o0/cstack", label: "See it on GitHub" },
    caseSlug: "cstack",
    image: { src: "/products/cstack/cover.webp", alt: "Six AI coding tools, Claude Code, Codex, OpenCode, DeepSeek, Kimi and Grok Build, all reading one set of rules." },
  },
  {
    slug: "clupiler",
    tone: "tone-ink",
    name: "Clupiler",
    line: "A Mac app that runs AI coding tools side by side, with phone apps for answering them. Built on MonoCode, an open-source app by Nick.",
    status: "in-work",
    badge: "Open source, no download yet",
    since: "Started Oct 2026",
    link: { href: "https://github.com/Clupai8o0/clupiler", label: "See it on GitHub" },
    caseSlug: "clupiler",
    image: { src: "/products/clupiler/desktop.webp", alt: "Clupiler on a Mac, with two made-up chats side by side." },
  },
  {
    slug: "flowerpress",
    tone: "tone-green",
    name: "Flowerpress",
    line: "A journal for Android and iPhone. It opens on a blank page, and every note you finish grows into a plant in your garden.",
    status: "in-work",
    badge: "Waitlist open",
    since: "Started Nov 2026. Both apps are built and not in the app stores yet",
    clear: true,
    link: { href: "https://flowerpress.clupai.com", label: "Join the waitlist" },
    caseSlug: "flowerpress",
    image: { src: "/products/flowerpress/desktop.webp", alt: "The Flowerpress home page: “Every note gets pressed into a flower.”" },
  },
  {
    slug: "kairos",
    tone: "tone-navy",
    name: "Kairos",
    line: "Books your tasks into the next two weeks and learns how long they really take.",
    status: "in-work",
    badge: "Rebuilding now",
    since: "Started Mar 2026, rebuilt from Oct 2026",
    caseSlug: "kairos",
    image: { src: "/products/kairos/week.webp", alt: "Kairos’s week view." },
  },
  {
    slug: "morgue",
    tone: "tone-ink",
    name: "morgue",
    line: "A library of web animations your AI coding tools can watch and rebuild.",
    status: "in-work",
    badge: "Waitlist open",
    since: "Started Aug 2026",
    link: { href: "https://morgue.clupai.com", label: "Join the waitlist" },
    caseSlug: "morgue",
    image: { src: "/products/morgue/desktop.webp", alt: "The morgue home page." },
  },
  {
    slug: "curio",
    tone: "tone-blue",
    name: "Curio",
    line: "Android and iPhone apps for learning spoken Telugu, with short daily practice, listening and simple conversations.",
    status: "in-work",
    badge: "Private for now",
    since: "Started Dec 2026",
    image: { src: "/products/curio/today.webp", alt: "Curio’s Today screen on an iPhone: “Say namaskaaram”, with a button to start the day’s 10 phrases." },
  },
  {
    slug: "recall",
    tone: "tone-navy",
    name: "Recall",
    line: "A Mac app that reads what’s on your screen, saves it as plain text notes, and keeps a to-do list from what it sees.",
    status: "in-work",
    badge: "Early build",
    since: "Started May 2026, no public screens yet",
    poster: "Your screen, written down.",
  },
  {
    slug: "visatrack",
    tone: "tone-blue",
    name: "VisaTrack",
    line: "A work-hours tracker for international students in Australia, with one answer: how many more hours you can work.",
    status: "in-work",
    badge: "Not released",
    since: "Built Jul 2026, waiting on a legal review",
    caseSlug: "visatrack",
    image: { src: "/work/visatrack/dashboard.webp", alt: "VisaTrack’s Today card." },
  },
  {
    slug: "govchat",
    tone: "tone-paper",
    name: "GovChat",
    line: "Ask in plain English and find Australian government datasets, with sources.",
    status: "in-work",
    badge: "Rebuilding, demo offline",
    since: "A GovHack 2025 winner, rebuilt from Dec 2026",
    caseSlug: "govchat",
    image: { src: "/products/govchat/trust.webp", alt: "GovChat answering a question." },
  },
];

/** Products with a page of their own. Recall has nothing public to show yet. */
export const withPage = products.filter((p) => !p.poster);

export function productBySlug(slug: string): Product | undefined
{
  return withPage.find((p) => p.slug === slug);
}

export const released = products.filter((p) => p.status === "released");
export const inWork = products.filter((p) => p.status === "in-work");
