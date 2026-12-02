/**
 * Single source of truth for ALL site content. Edit text, events, board, resources,
 * shop products and membership tiers here, no component changes needed.
 *
 * Wording marked "from public sources" comes from Simone's published interview
 * (Voyage ATL, Aug 2026) and SWAC's public profiles.
 * Anything marked DRAFT is ours and must be confirmed by Simone before launch.
 */

export const site = {
  name: "Sistahs With Ausome Children",
  short: "SWAC",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.sistahswithausomechildren.org",
  founded: 2022,
  city: "Peachtree City, GA",
  // DRAFT: confirm the real inbox
  email: "hello@sistahswithausomechildren.org",
  tagline: "A village for the mothers raising Ausome children.",
  mission:
    "SWAC is a women-led 501(c)(3) nonprofit supporting, empowering and uplifting Black and Brown mothers raising children with autism, through community, resources, advocacy and sistahood.",
  socials: {
    instagram: "https://www.instagram.com/sistahswithausomechildren/",
    facebook: "https://www.facebook.com/SWAC2022/",
    linkedin: "https://www.linkedin.com/company/swac2022/",
  },
  shopifyUrl: process.env.NEXT_PUBLIC_SHOPIFY_URL ?? "",
} as const;

export const nav = [
  { label: "About", href: "/about" },
  { label: "Programs", href: "/programs" },
  { label: "Resources", href: "/resources" },
  { label: "Events", href: "/events" },
  { label: "Social Club", href: "/social-club" },
  { label: "Get Involved", href: "/get-involved" },
  { label: "Shop", href: "/shop" },
] as const;

export const footerNav = [
  ...nav,
  { label: "Board of Directors", href: "/board" },
  { label: "Blog & News", href: "/blog" },
  { label: "Contact", href: "/contact" },
  { label: "Donate", href: "/donate" },
] as const;

export const marquee = ["Seen", "Heard", "Supported", "Empowered", "Sistahood", "Ausome", "Advocacy", "Community"];

export const facts = [
  { k: "2022", v: "Founded" },
  { k: "501(c)(3)", v: "Nonprofit" },
  { k: "Women-led", v: "Built from lived experience" },
  { k: "Black & Brown", v: "Mothers at our center" },
];

export const founderStory = [
  "SWAC began with Simone's own lived experience as an autism mom. After her daughter Jewel was diagnosed, she went looking for community, resources and a safe space to connect with mothers who truly understood.",
  "What she found was a gap. Many mothers, especially Black and Brown mothers, were navigating the journey feeling isolated, overwhelmed and unsure where to turn. So in 2022, Simone and co-founder Jess Gardner built the village they were searching for.",
  "Our name says it all. \u201CSistahs\u201D is the sistahood we build among mothers. \u201CAusome\u201D celebrates the uniqueness and beauty of our children.",
];

export const values = [
  { title: "Seen & understood", text: "Support that is authentic, culturally responsive and rooted in empathy, because we share the experiences of the families we serve." },
  { title: "Mothers matter", text: "Mothers are more than caregivers. They have dreams, talents and purpose, and we walk alongside them." },
  { title: "Education & advocacy", text: "We help mothers navigate resources confidently and make informed decisions for their children." },
  { title: "A village, not a handout", text: "Support begins the moment a family needs it most, and grows through sistahood." },
];

/** Programs. Resource Backpack + support/virtual/events/self-care/partnerships are from public sources. */
export const programs = [
  {
    id: "backpack",
    title: "Resource Backpack Initiative",
    kicker: "For newly diagnosed families",
    text: "A backpack filled with tools, information and encouragement for families taking their first steps after an autism diagnosis, so no mother has to start from zero.",
    points: ["Autism basics and next-step guides", "Connections to support services", "Encouragement from moms who have been there"],
  },
  {
    id: "support",
    title: "Support Groups & Virtual Gatherings",
    kicker: "Connect from anywhere",
    text: "Safe, honest conversations with mothers who understand. Join virtually, share what is on your heart and leave feeling less alone.",
    points: ["Virtual moms circles", "Peer-to-peer encouragement", "Guest speakers and educators"],
  },
  {
    id: "events",
    title: "Community Events & Social Experiences",
    kicker: "Joy is part of the work",
    text: "Social events, family gatherings and community days where moms and children are celebrated exactly as they are.",
    points: ["Family-friendly meetups", "Seasonal celebrations", "Resource fairs and community days"],
  },
  {
    id: "selfcare",
    title: "Self-Care & Retreats",
    kicker: "Pour into the mother",
    text: "Restful, restorative experiences that remind mothers of the incredible women they are beyond their role as caregivers.",
    points: ["Wellness and self-care days", "Mom retreats", "Mindset and empowerment sessions"],
  },
  {
    id: "advocacy",
    title: "Education & Advocacy",
    kicker: "Know your voice",
    text: "Workshops and guidance to help mothers navigate schools, services and systems and advocate with confidence.",
    points: ["IEP and school advocacy", "Understanding services and rights", "Awareness and community education"],
  },
  {
    id: "partners",
    title: "Partnerships",
    kicker: "Together, further",
    text: "We partner with organizations, businesses and providers to bring more resources, more access and more opportunity to our families.",
    points: ["Provider and community partners", "Sponsored events", "Resource distribution"],
  },
] as const;

export type Resource = {
  title: string;
  org: string;
  category: string;
  text: string;
  url: string;
  tags: string[];
};

export const resourceCategories = [
  "Newly Diagnosed",
  "Education & IEPs",
  "Health & Therapy",
  "Advocacy & Legal",
  "Mom Wellness",
  "Georgia Resources",
] as const;

/**
 * DRAFT starter directory (well-known national and Georgia organizations).
 * SWAC team: review, remove or add. Every entry is just a row, add more any time.
 */
export const resources: Resource[] = [
  { title: "Learn the Signs. Act Early.", org: "CDC", category: "Newly Diagnosed", text: "Developmental milestones, screening information and what to do if you have concerns.", url: "https://www.cdc.gov/act-early/", tags: ["screening", "milestones", "early intervention"] },
  { title: "Autism Resource Hub", org: "Autism Society of America", category: "Newly Diagnosed", text: "Guides, local affiliates and a national helpline for families at every stage.", url: "https://autismsociety.org", tags: ["helpline", "guides", "family"] },
  { title: "Tool Kits for Families", org: "Autism Speaks", category: "Newly Diagnosed", text: "Free tool kits including the 100 Day Kit for newly diagnosed families.", url: "https://www.autismspeaks.org/tool-kit", tags: ["100 day kit", "tool kit", "diagnosis"] },
  { title: "Understanding IEPs", org: "Understood", category: "Education & IEPs", text: "Plain-language explainers on IEPs, 504 plans and working with your child's school.", url: "https://www.understood.org", tags: ["iep", "504", "school"] },
  { title: "Special Education Law & Advocacy", org: "Wrightslaw", category: "Education & IEPs", text: "Trusted articles and guides on special education law and parent advocacy.", url: "https://www.wrightslaw.com", tags: ["law", "iep", "rights"] },
  { title: "Find Your Parent Center", org: "Center for Parent Information & Resources", category: "Education & IEPs", text: "Every U.S. state has a federally funded Parent Center offering free training and support.", url: "https://www.parentcenterhub.org/find-your-center/", tags: ["training", "parent center", "support"] },
  { title: "Parent to Parent of Georgia", org: "P2P Georgia", category: "Georgia Resources", text: "Georgia's family-to-family support and information network for families of children with disabilities.", url: "https://www.p2pga.org", tags: ["georgia", "peer support", "family"] },
  { title: "Georgia Advocacy Office", org: "GAO", category: "Advocacy & Legal", text: "Georgia's protection and advocacy agency for people with disabilities.", url: "https://thegao.org", tags: ["georgia", "rights", "legal"] },
  { title: "Self-Advocacy Resources", org: "Autistic Self Advocacy Network", category: "Advocacy & Legal", text: "Resources and perspectives written by and for autistic people.", url: "https://autisticadvocacy.org", tags: ["self-advocacy", "autistic voices"] },
  { title: "Autism Health & Therapy Guides", org: "Autism Speaks", category: "Health & Therapy", text: "Overviews of therapies, health care and finding providers.", url: "https://www.autismspeaks.org/family-services", tags: ["aba", "speech", "ot", "providers"] },
  { title: "Special Olympics Georgia", org: "Special Olympics", category: "Georgia Resources", text: "Year-round sports, health and community programs for people with intellectual disabilities.", url: "https://www.specialolympicsga.org", tags: ["georgia", "sports", "community"] },
  { title: "988 Suicide & Crisis Lifeline", org: "988", category: "Mom Wellness", text: "Call or text 988 any time for free, confidential support in a crisis.", url: "https://988lifeline.org", tags: ["crisis", "mental health", "24/7"] },
  { title: "Caregiver Mental Health", org: "NAMI", category: "Mom Wellness", text: "Support groups and education for people caring for loved ones, including caregivers' own wellbeing.", url: "https://www.nami.org", tags: ["mental health", "caregiver", "support"] },
];

export type EventItem = {
  id: string;
  title: string;
  date: string;
  time: string;
  place: string;
  kind: string;
  text: string;
  price: string;
};

/** DRAFT sample events. Replace with real dates before launch. */
export const events: EventItem[] = [
  { id: "moms-circle", title: "Sistahs Circle: Virtual Moms Night", date: "2027-01-14", time: "7:00 PM ET", place: "Virtual (Zoom)", kind: "Support", text: "An honest, welcoming evening for mothers raising children with autism. Bring a cup of tea and your whole self.", price: "Free" },
  { id: "backpack-drive", title: "Resource Backpack Community Day", date: "2027-02-20", time: "11:00 AM ET", place: "Peachtree City, GA", kind: "Community", text: "Help us pack and distribute Resource Backpacks to newly diagnosed families.", price: "Free" },
  { id: "self-care", title: "Pour Into Her: Self-Care Saturday", date: "2027-03-27", time: "10:00 AM ET", place: "Atlanta area, GA", kind: "Self-care", text: "A restorative morning of wellness, connection and rest for mothers.", price: "$25" },
];

export type Person = { name: string; role: string; bio: string; photo?: string };

/** Co-founders are real (public interview). Remaining board seats are placeholders for Simone to complete. */
export const board: Person[] = [
  {
    name: "Simone Smith-Gillette",
    role: "Co-Founder & CEO",
    bio: "Simone is a wife, mother of three and an autism mom. After her daughter Jewel was diagnosed with autism in late 2020, she searched for community and resources, then built the village she needed. She leads SWAC with a deep belief that when mothers feel supported, families and communities grow stronger.",
  },
  {
    name: "Jess Gardner",
    role: "Co-Founder",
    bio: "Jess's passion and commitment helped shape SWAC and bring it to life. She is an autism mom and a founding voice of the sistahood.",
  },
  { name: "Board Member Name", role: "Board Position", bio: "Bio coming soon. Replace this placeholder in src/lib/site.ts." },
  { name: "Board Member Name", role: "Board Position", bio: "Bio coming soon. Replace this placeholder in src/lib/site.ts." },
  { name: "Board Member Name", role: "Board Position", bio: "Bio coming soon. Replace this placeholder in src/lib/site.ts." },
];

export const donationTiers = [
  { amount: 25, impact: "a Resource Backpack starter kit for a newly diagnosed family" },
  { amount: 50, impact: "a mother's seat at a virtual support gathering and take-home guide" },
  { amount: 100, impact: "a complete Resource Backpack with information, tools and encouragement" },
  { amount: 250, impact: "a self-care experience for a mother who rarely gets one" },
  { amount: 500, impact: "a community resource day for dozens of families" },
] as const;

export const money = (n: number) => `$${n.toLocaleString("en-US", { maximumFractionDigits: 2 })}`;

export const membershipTiers = [
  {
    id: "sistah",
    name: "Sistah",
    monthly: 15,
    yearly: 150,
    blurb: "For the mom who wants her village close.",
    perks: ["Members-only area access", "Monthly virtual Sistahs Circle", "Early access to event registration", "Member discount in the SWAC shop"],
  },
  {
    id: "sistah-plus",
    name: "Sistah Plus",
    monthly: 30,
    yearly: 300,
    blurb: "The full experience for the mom who wants it all.",
    perks: ["Everything in Sistah", "Exclusive member-only events and activities", "Priority seating for retreats and self-care days", "Welcome gift and member recognition", "Guest-speaker and workshop recordings"],
    featured: true,
  },
] as const;

export const memberBenefits = [
  { title: "Members-only events", text: "Brunches, game nights, wellness days and activities reserved for the club." },
  { title: "Private community space", text: "A calm, judgment-free place to connect with moms who truly get it." },
  { title: "Workshops & replays", text: "Education, advocacy training and guest speakers, on your schedule." },
  { title: "Shop perks", text: "Member pricing on SWAC merchandise, with every purchase funding families." },
];

export type Product = { id: string; name: string; price: number; text: string; soon?: boolean; tag?: string };

/** DRAFT products. With Shopify connected (NEXT_PUBLIC_SHOPIFY_URL) every item links to the live store. */
export const products: Product[] = [
  { id: "tee", name: "Ausome Mama Tee", price: 32, text: "Soft heavyweight cotton in blush or maroon with the SWAC heart mark.", tag: "Best seller" },
  { id: "tote", name: "Village Canvas Tote", price: 24, text: "Carry the mission. Every tote helps fund a Resource Backpack.", tag: "Gives back" },
  { id: "mug", name: "Sistahood Mug", price: 18, text: "Cream ceramic with a maroon handle, for slow, soft mornings." },
  { id: "journal", name: "Mama Moments Journal", price: 22, text: "A guided journal for reflection, wins and rest.", soon: true },
  { id: "bundle", name: "Sponsor a Resource Backpack", price: 100, text: "Fund a complete backpack for a newly diagnosed family.", tag: "Impact" },
  { id: "pin", name: "Heart Puzzle Enamel Pin", price: 12, text: "A small piece of the puzzle to wear every day.", soon: true },
];

export type Post = { slug: string; title: string; date: string; category: string; excerpt: string; body: string[] };

/** DRAFT starter posts. Add new ones at the top. */
export const posts: Post[] = [
  {
    slug: "featured-in-voyage-atl",
    title: "Simone Smith-Gillette featured in VoyageATL Magazine",
    date: "2026-08-05",
    category: "News",
    excerpt: "Our Co-Founder & CEO shares the story behind SWAC, the Resource Backpack Initiative and the village we are building.",
    body: [
      "We are honored that VoyageATL Magazine sat down with our Co-Founder & CEO, Simone Smith-Gillette, to share how Sistahs With Ausome Children began.",
      "In the interview, Simone talks about her journey as an autism mom, the gap in support for Black and Brown mothers, and the Resource Backpack Initiative that helps newly diagnosed families take their first steps with confidence.",
      "Thank you to everyone in our village whose belief in this mission makes the work possible.",
    ],
  },
  {
    slug: "what-is-the-resource-backpack",
    title: "What is the Resource Backpack Initiative?",
    date: "2026-06-10",
    category: "Programs",
    excerpt: "A look at how a simple backpack can change the first weeks after an autism diagnosis.",
    body: [
      "Receiving a diagnosis brings many emotions, many questions and a lot of uncertainty. Many families do not know where to begin.",
      "Our Resource Backpack gives families tools to understand autism, connect with support services and feel more confident as they begin their advocacy journey.",
      "Know a family who could use one? Reach out through our contact page, or sponsor a backpack in our shop.",
    ],
  },
  {
    slug: "mothers-are-more-than-caregivers",
    title: "Mothers are more than caregivers",
    date: "2026-04-22",
    category: "Community",
    excerpt: "Why SWAC pours into the mother, not just the child.",
    body: [
      "At SWAC we believe mothers are individuals with dreams, talents, passions and purpose.",
      "That is why our programs include self-care, retreats and social experiences alongside education and advocacy. When mothers feel supported, empowered and connected, families and communities become stronger.",
    ],
  },
];

export const involve = {
  volunteer: ["Event day support", "Resource Backpack packing", "Virtual meeting hosting", "Photography and storytelling", "Professional skills (design, legal, finance)"],
  partner: ["Community and school partnerships", "Provider partnerships", "In-kind resource donations", "Co-hosted events and workshops"],
  sponsor: ["Event sponsorship", "Backpack sponsorship", "Retreat and self-care sponsorship", "Annual impact partnership"],
};
