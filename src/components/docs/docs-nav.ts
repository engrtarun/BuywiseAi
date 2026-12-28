export type NavLink = {
  label: string;
  href: string;
  badge?: string;
  external?: boolean;
};

export type NavGroup = {
  title: string;
  links: NavLink[];
};

export type SearchItem = {
  title: string;
  section: "Docs" | "What's New";
  href: string;
  keywords: string;
};

export type TocItem = {
  id: string;
  label: string;
};

export type MobileTab = {
  id: string;
  label: string;
  href: string;
};

export const DOCS_TOC: TocItem[] = [
  { id: "overview", label: "Overview" },
  { id: "explore-mode", label: "Explore Mode" },
  { id: "deep-research", label: "Deep Research" },
  { id: "quick-buy-mode", label: "Quick Buy" },
  { id: "quick-food-mode", label: "Quick Food" },
  { id: "virtual-wardrobe", label: "Virtual Wardrobe" },
  { id: "accounts-and-limits", label: "Accounts & limits" },
  { id: "architecture", label: "Architecture" },
  { id: "issue-first-workflow", label: "Issue-first workflow" },
  { id: "pull-requests-and-the-gate", label: "Pull requests & the gate" },
  { id: "commands", label: "Run it locally" },
  { id: "faq", label: "FAQ" },
];

export const WHATSNEW_TOC: TocItem[] = [
  { id: "opening", label: "Opening scene" },
  { id: "chapter-1", label: "01 · The blank box" },
  { id: "chapter-2", label: "02 · The second opinion" },
  { id: "chapter-3", label: "03 · Checkout, minus tabs" },
  { id: "chapter-4", label: "04 · Dinner, decoded" },
  { id: "chapter-5", label: "05 · A mirror with data" },
  { id: "chapter-6", label: "06 · Trust, repaired" },
  { id: "chapter-7", label: "07 · Less paperwork" },
  { id: "chapter-8", label: "08 · No issue, no work" },
  { id: "chapter-9", label: "09 · Twenty-eight languages" },
  { id: "chapter-10", label: "10 · Next scenes" },
  { id: "issue-ledger", label: "Issue ledger" },
  { id: "closing", label: "Closing scene" },
];

export const DOCS_NAV: NavGroup[] = [
  {
    title: "Getting started",
    links: [
      { label: "Overview", href: "/docs#overview" },
      { label: "What's New", href: "/docs/whatsnew", badge: "Log" },
    ],
  },
  {
    title: "Using BuyWise",
    links: [
      { label: "Explore Mode", href: "/docs#explore-mode" },
      { label: "Deep Research", href: "/docs#deep-research" },
      { label: "Quick Buy", href: "/docs#quick-buy-mode" },
      { label: "Quick Food", href: "/docs#quick-food-mode" },
      { label: "Virtual Wardrobe", href: "/docs#virtual-wardrobe" },
      { label: "Accounts & limits", href: "/docs#accounts-and-limits" },
    ],
  },
  {
    title: "For builders",
    links: [
      { label: "Architecture", href: "/docs#architecture" },
      { label: "Issue-first workflow", href: "/docs#issue-first-workflow" },
      { label: "Pull requests & the gate", href: "/docs#pull-requests-and-the-gate" },
      { label: "Run it locally", href: "/docs#commands" },
      { label: "FAQ", href: "/docs#faq" },
    ],
  },
  {
    title: "More",
    links: [
      {
        label: "GitHub repository",
        href: "https://github.com/engrtarun/BuywiseAi",
        external: true,
      },
      {
        label: "Open an issue",
        href: "https://github.com/engrtarun/BuywiseAi/issues/new/choose",
        external: true,
      },
      { label: "Back to chat", href: "/" },
    ],
  },
];

export const WHATSNEW_NAV: NavGroup[] = [
  {
    title: "The story",
    links: [
      { label: "Opening scene", href: "/docs/whatsnew#opening" },
      { label: "01 · The blank box", href: "/docs/whatsnew#chapter-1" },
      { label: "02 · The second opinion", href: "/docs/whatsnew#chapter-2" },
      { label: "03 · Checkout, minus tabs", href: "/docs/whatsnew#chapter-3" },
      { label: "04 · Dinner, decoded", href: "/docs/whatsnew#chapter-4" },
      { label: "05 · A mirror with data", href: "/docs/whatsnew#chapter-5" },
    ],
  },
  {
    title: "The receipts",
    links: [
      { label: "06 · Trust, repaired", href: "/docs/whatsnew#chapter-6" },
      { label: "07 · Less paperwork", href: "/docs/whatsnew#chapter-7" },
      { label: "08 · No issue, no work", href: "/docs/whatsnew#chapter-8" },
      { label: "09 · Twenty-eight languages", href: "/docs/whatsnew#chapter-9" },
      { label: "10 · Next scenes", href: "/docs/whatsnew#chapter-10" },
    ],
  },
  {
    title: "Ledger",
    links: [
      { label: "Issue ledger", href: "/docs/whatsnew#issue-ledger" },
      { label: "Closing scene", href: "/docs/whatsnew#closing" },
    ],
  },
  {
    title: "Elsewhere",
    links: [
      { label: "Documentation", href: "/docs" },
      {
        label: "GitHub repository",
        href: "https://github.com/engrtarun/BuywiseAi",
        external: true,
      },
      {
        label: "Open an issue",
        href: "https://github.com/engrtarun/BuywiseAi/issues/new/choose",
        external: true,
      },
    ],
  },
];

export const MOBILE_TABS_DOCS: MobileTab[] = [
  { id: "overview", label: "Overview", href: "/docs#overview" },
  { id: "explore-mode", label: "Explore", href: "/docs#explore-mode" },
  { id: "deep-research", label: "Deep Research", href: "/docs#deep-research" },
  { id: "quick-buy-mode", label: "Quick Buy", href: "/docs#quick-buy-mode" },
  { id: "quick-food-mode", label: "Quick Food", href: "/docs#quick-food-mode" },
  { id: "virtual-wardrobe", label: "Wardrobe", href: "/docs#virtual-wardrobe" },
  { id: "architecture", label: "Architecture", href: "/docs#architecture" },
  { id: "issue-first-workflow", label: "Workflow", href: "/docs#issue-first-workflow" },
  { id: "faq", label: "FAQ", href: "/docs#faq" },
];

export const MOBILE_TABS_WHATSNEW: MobileTab[] = [
  { id: "opening", label: "Opening", href: "/docs/whatsnew#opening" },
  { id: "chapter-1", label: "Promise", href: "/docs/whatsnew#chapter-1" },
  { id: "chapter-3", label: "Shortcuts", href: "/docs/whatsnew#chapter-3" },
  { id: "chapter-6", label: "Trust", href: "/docs/whatsnew#chapter-6" },
  { id: "chapter-8", label: "Built in public", href: "/docs/whatsnew#chapter-8" },
  { id: "issue-ledger", label: "Ledger", href: "/docs/whatsnew#issue-ledger" },
  { id: "closing", label: "Closing", href: "/docs/whatsnew#closing" },
];

const DOCS_KEYWORDS: Record<string, string> = {
  overview: "start quick start guide help home guest onboarding",
  "explore-mode": "explore visual discovery browse product spotlight suggestions",
  "deep-research": "research critic review compare specs hardware multi-source validation semantic cache",
  "quick-buy-mode": "quick buy checkout price crawler links shopping speed profile",
  "quick-food-mode": "quick food restaurants dinner menu delivery local dining",
  "virtual-wardrobe": "wardrobe outfit fit overlay apparel sizing clothes fashion",
  "accounts-and-limits": "account login google sign in guest limit temporary chat profile theme settings premium",
  architecture: "stack next.js react tailwind cloudflare workers d1 qwen serper api source code",
  "issue-first-workflow": "contributing contributor issue labels milestone branch commits github workflow",
  "pull-requests-and-the-gate": "pr pull request gate check review merge requirements labels",
  commands: "npm run dev build lint test typecheck deploy local setup",
  faq: "questions help purchases refunds price dark mode bug report licence license",
};

const WHATSNEW_KEYWORDS: Record<string, string> = {
  opening: "story intro whats new changelog release notes",
  "chapter-1": "explore mode launch scene visual discovery",
  "chapter-2": "deep research critic review loop hardware validation",
  "chapter-3": "quick buy checkout price links shopping",
  "chapter-4": "quick food restaurants dinner local",
  "chapter-5": "virtual wardrobe outfit clothes fit",
  "chapter-6": "fixes accessibility motion dialog focus issues 23",
  "chapter-7": "google oauth cloudflare d1 supabase migration qwen backend issues 4 5 6 9",
  "chapter-8": "issue first workflow gate webhook openset codeql issues 11 12 13 14 16 19",
  "chapter-9": "readme translations languages hindi english lint ci issue 28",
  "chapter-10": "roadmap next open issues 17 18 20 21 22 23 24",
  "issue-ledger": "issues all open closed list board github labels milestones",
  closing: "contribute github star open issue next steps",
};

export const SEARCH_INDEX: SearchItem[] = [
  ...DOCS_TOC.map((item) => ({
    title: item.label,
    section: "Docs" as const,
    href: `/docs#${item.id}`,
    keywords: `${item.label} ${DOCS_KEYWORDS[item.id] ?? ""}`,
  })),
  ...WHATSNEW_TOC.map((item) => ({
    title: item.label,
    section: "What's New" as const,
    href: `/docs/whatsnew#${item.id}`,
    keywords: `${item.label} ${WHATSNEW_KEYWORDS[item.id] ?? ""}`,
  })),
];
