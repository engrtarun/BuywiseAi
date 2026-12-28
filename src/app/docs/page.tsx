import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Compass,
  Database,
  GitBranch,
  Info,
  Layers,
  Microscope,
  Search,
  ShieldCheck,
  Shirt,
  Sparkles,
  Terminal,
  UtensilsCrossed,
  Zap,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Documentation",
  description:
    "Learn how BuyWise AI works: five shopping modes, Deep Research with a Critic loop, Quick Buy, Quick Food, Virtual Wardrobe, architecture, issue-first workflow, and commands.",
  alternates: {
    canonical: "/docs",
  },
};

const GITHUB_URL = "https://github.com/engrtarun/BuywiseAi";
const NEW_ISSUE_URL = `${GITHUB_URL}/issues/new/choose`;

const MODES = [
  {
    name: "Explore Mode",
    slug: "is-explore",
    icon: Compass,
    pill: "Default · browse first",
    tagline: "Lightweight, visual, browse-first experience for quick discoveries.",
    desc: "The moment you land, Explore already has something to show you. A rotating showcase keeps ideas moving while fresh suggestion prompts stop the blinking cursor from winning.",
    points: [
      "Visual showcase that refreshes while you think.",
      "Rotating suggestion prompts, refreshed every 30 seconds.",
      "Zero setup: type anything or tap a prompt to begin.",
    ],
    foot: "Best for · browsing, gifts, “show me something cool”",
  },
  {
    name: "Deep Research",
    slug: "is-research",
    icon: Microscope,
    pill: "Slow on purpose",
    tagline: "Guided, interactive hardware specification and performance comparisons.",
    desc: "This is the mode for expensive decisions. Instead of one confident paragraph, it runs a guided comparison — then hands its own draft to a Critic agent before you ever see it.",
    points: [
      "Critic review loop challenges the first draft with a judge score.",
      "Multi-source factual validation across gathered results.",
      "Semantic cache keeps repeated research fast without redoing the work.",
      "Built for specs: laptops, phones, cameras, components.",
    ],
    foot: "Best for · high-stakes hardware buys",
  },
  {
    name: "Quick Buy",
    slug: "is-quickbuy",
    icon: Zap,
    pill: "Fast lane",
    tagline:
      "Express checkout parameter mapper with autonomous buy-link generation, live crawler price scraping, stacked ranking, and top-seller prioritization.",
    desc: "Skip the essay. Quick Buy turns your sentence into checkout-ready parameters, scrapes live prices from shopping results, and returns a short, ranked shortlist with links.",
    points: [
      "Parameter mapper converts budget, size, colour, and must-haves into search fields.",
      "Live crawler links pull prices at request time.",
      "Stacked ranking surfaces strong matches instead of raw listing order.",
    ],
    foot: "Best for · “find it and tell me where to buy”",
  },
  {
    name: "Quick Food",
    slug: "is-food",
    icon: UtensilsCrossed,
    pill: "Local · right now",
    tagline:
      "Real-time localized dataset mapper for quick-food ordering, live local restaurant catalogs, best offers, and festive deals.",
    desc: "Hungry is a different search problem. Quick Food maps where you are and what is actually available nearby, then gets you to a decision before your stomach files a complaint.",
    points: [
      "Localized dataset mapping for nearby restaurants.",
      "Best offers and festive deals surfaced with the catalogue.",
      "Fast, appetite-first flow instead of a generic web search.",
    ],
    foot: "Best for · lunch decisions in under a minute",
  },
  {
    name: "Virtual Wardrobe",
    slug: "is-wardrobe",
    icon: Shirt,
    pill: "Fit first",
    tagline:
      "Interactive visual overlays and fit catalog parameter profiling with wardrobe copilot tools for virtual try-ons and accessory matching.",
    desc: "Wardrobe closes the gap between “cute on the model” and “right on me”. Upload a photo, try looks on visually, and let fit profiling and copilot tools handle size, styling, and accessories.",
    points: [
      "Interactive visual overlays show how a piece sits on you.",
      "Fit catalog parameter profiling keeps sizing structured.",
      "Wardrobe copilot pairs pieces and suggests accessories.",
    ],
    foot: "Best for · outfit checks, events, “does this go with that?”",
  },
];

const FAQS = [
  {
    q: "Is BuyWise AI free to use?",
    a: "You can start as a guest without creating an account. Guests get a daily message limit. Signing in with Google keeps your chats and wardrobe attached to your account.",
  },
  {
    q: "Which mode should I pick?",
    a: "Use Explore when you are browsing, Deep Research when the purchase is expensive and spec-heavy, Quick Buy when you already know what you want, Quick Food when you are hungry near you, and Virtual Wardrobe when fit or styling is the question. You can switch modes from the chat header.",
  },
  {
    q: "Does BuyWise still use Gemini or Groq?",
    a: "No. The current runtime uses a self-hosted Qwen 2.5 Coder model through an OpenAI-compatible endpoint, with Serper for live search. Older notes mentioning Gemini or Groq are historical from before the migration.",
  },
  {
    q: "Where is my data stored?",
    a: "Account sessions use an HttpOnly cookie and Cloudflare D1 stores application data. Treat chat like any online service: never paste passwords, card numbers, or one-time codes into the box.",
  },
  {
    q: "Why are issues and pull requests part of the docs?",
    a: "Because this repository runs on an issue-first workflow. Every feature, fix, and docs page starts as a tracked issue with a type, labels, and a milestone. This page shipped through issue #24.",
  },
  {
    q: "Can I contribute?",
    a: "Yes. Search existing issues, open a new one if needed, branch from main as type/issue-number-description, link the issue in your PR with Closes #N, and let the label gate and CI check your work before review.",
  },
  {
    q: "Do the docs still work if animations are turned off?",
    a: "Yes. Content is server-rendered and readable without JavaScript. GSAP motion is progressive enhancement, and everything respects prefers-reduced-motion: reduce.",
  },
];

function CodeBlock({ title, code }: { title: string; code: string }) {
  return (
    <div className="bw-code">
      <div className="bw-code-head">
        <span className="bw-code-dot" aria-hidden="true" />
        <span className="bw-code-dot" aria-hidden="true" />
        <span className="bw-code-dot" aria-hidden="true" />
        <span className="bw-code-title">{title}</span>
      </div>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}

export default function DocsPage() {
  return (
    <article className="bw-article">
      <header id="overview" className="bw-hero" data-hero>
        <p className="bw-hero-eyebrow" data-hero-item>
          Documentation · Built for shoppers and builders
        </p>
        <h1 data-hero-item>
          One chat box.
          <br />
          <span className="bw-accent-text">Five ways to shop smarter.</span>
        </h1>
        <p className="bw-hero-lead" data-hero-item>
          BuyWise AI is not another search bar with a personality. It reads the goal behind your
          sentence, picks the right tool for it, shows where the answer came from, and keeps your
          budget, size, and taste in mind. This page is the whole map. Six minutes, zero fluff.
        </p>
        <div className="bw-hero-actions" data-hero-item>
          <a href="#explore-mode" className="bw-btn bw-btn-primary">
            Meet the five modes
            <ArrowDown className="bw-icon bw-icon-sm" aria-hidden="true" />
          </a>
          <Link href="/docs/whatsnew" className="bw-btn bw-btn-ghost">
            Read What&apos;s New
            <ArrowRight className="bw-icon bw-icon-sm" aria-hidden="true" />
          </Link>
        </div>
        <dl className="bw-hero-meta" data-hero-item>
          <div>
            <dt>Stack</dt>
            <dd>Next.js 16 · React 19 · Cloudflare Workers</dd>
          </div>
          <div>
            <dt>Brain</dt>
            <dd>Qwen 2.5 Coder + Serper search</dd>
          </div>
          <div>
            <dt>Memory</dt>
            <dd>Cloudflare D1 · Google sign-in</dd>
          </div>
        </dl>
      </header>

      <div className="bw-grid-3" data-reveal-group>
        <a href="#explore-mode" className="bw-card bw-path-card" data-reveal-item>
          <p className="bw-kicker">I&apos;m shopping</p>
          <h4>Meet the five modes</h4>
          <p>What each mode does, when it wins, and the shortcut to reach it.</p>
        </a>
        <a href="#architecture" className="bw-card bw-path-card" data-reveal-item>
          <p className="bw-kicker">I&apos;m building</p>
          <h4>See the stack</h4>
          <p>Workers, D1, Qwen, Serper, auth, CI, and how a request travels.</p>
        </a>
        <a href="#issue-first-workflow" className="bw-card bw-path-card" data-reveal-item>
          <p className="bw-kicker">I&apos;m shipping</p>
          <h4>Follow the workflow</h4>
          <p>Issue-first rules, label facets, the PR gate, and the commands to run.</p>
        </a>
      </div>

      {/* ---------------------------------------------------------------- */}

      <section id="explore-mode" className="bw-section">
        <header className="bw-sec-head" data-reveal>
          <p className="bw-kicker">01 · The modes</p>
          <h2>Five modes. One box. No mode maze.</h2>
          <p className="bw-lead">
            Most assistants make you choose a tool before they know what you need. BuyWise flips
            that. Describe the mission in normal words and the active mode changes the prompts,
            tools, and answer shape to fit the job.
          </p>
        </header>

        <div className="bw-modes" data-reveal-group>
          {MODES.map((mode) => {
            const Icon = mode.icon;
            return (
              <article
                key={mode.name}
                className={`bw-mode-card ${mode.slug}`}
                data-reveal-item
              >
                <div className="bw-mode-top">
                  <span className="bw-mode-icon" aria-hidden="true">
                    <Icon className="bw-icon" />
                  </span>
                  <span className="bw-mode-pill">{mode.pill}</span>
                </div>
                <h3>{mode.name}</h3>
                <p className="bw-mode-tag">{mode.tagline}</p>
                <p className="bw-mode-desc">{mode.desc}</p>
                <ul className="bw-mode-points">
                  {mode.points.map((point) => (
                    <li key={point}>
                      <Check className="bw-icon bw-icon-sm" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <p className="bw-mode-foot">{mode.foot}</p>
              </article>
            );
          })}
        </div>

        <div className="bw-callout" data-reveal>
          <Sparkles className="bw-icon bw-callout-icon" aria-hidden="true" />
          <div>
            <p>
              <strong>Switch modes from the chat header.</strong> You do not have to restart the
              conversation to change direction. The active mode travels with your request, so the
              same question can get an Explore answer or a Deep Research answer.
            </p>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}

      <section id="deep-research" className="bw-section">
        <header className="bw-sec-head" data-reveal>
          <p className="bw-kicker">02 · Deep Research</p>
          <h2>The mode that argues with itself before it answers you.</h2>
          <p className="bw-lead">
            A big purchase deserves more than a bold paragraph. Deep Research treats a question
            like a case file: gather evidence, write a finding, then let the Critic try to break it
            before you spend money.
          </p>
        </header>

        <ol className="bw-steps" data-reveal>
          <li className="bw-step">
            <span className="bw-step-num">01</span>
            <div className="bw-step-body">
              <h4>Scope the question</h4>
              <p>
                Your goal is turned into research queries. Budget, use case, and constraints become
                explicit instead of being guessed later.
              </p>
            </div>
          </li>
          <li className="bw-step">
            <span className="bw-step-num">02</span>
            <div className="bw-step-body">
              <h4>Gather real sources</h4>
              <p>
                Searches run across shopping and organic results so specs, prices, and independent
                takes can be compared side by side.
              </p>
            </div>
          </li>
          <li className="bw-step">
            <span className="bw-step-num">03</span>
            <div className="bw-step-body">
              <h4>Draft the comparison</h4>
              <p>
                The first answer is a structured draft: candidates, specs, performance notes, and
                tradeoffs. It is deliberately not the final answer.
              </p>
            </div>
          </li>
          <li className="bw-step">
            <span className="bw-step-num">04</span>
            <div className="bw-step-body">
              <h4>Critic review loop</h4>
              <p>
                A Critic agent reviews the draft, scores it, and pushes for corrections. Multi-source
                factual validation checks claims against gathered evidence before the answer is
                revised.
              </p>
            </div>
          </li>
        </ol>

        <div className="bw-grid-2" data-reveal-group>
          <div className="bw-card" data-reveal-item>
            <h4>What the Critic hunts for</h4>
            <ul className="bw-list" style={{ marginTop: 12, marginBottom: 0 }}>
              <li>Specs or prices that do not match the gathered sources.</li>
              <li>Bold claims without evidence behind them.</li>
              <li>Tradeoffs that were skipped to make a pick sound easy.</li>
              <li>Missing contenders that obviously belong in the shortlist.</li>
            </ul>
          </div>
          <div className="bw-card" data-reveal-item>
            <h4>What you get back</h4>
            <ul className="bw-checklist" style={{ marginTop: 12, marginBottom: 0 }}>
              <li>Side-by-side specification and performance comparisons.</li>
              <li>A recommendation that explains what you gain and give up.</li>
              <li>Follow-up questions that narrow the choice further.</li>
              <li>Semantic cache hits for repeated research on popular queries.</li>
            </ul>
          </div>
        </div>

        <div className="bw-callout" data-reveal>
          <Info className="bw-icon bw-callout-icon" aria-hidden="true" />
          <div>
            <p>
              <strong>When not to use it:</strong> if you already know the exact model and just want
              the best live link, Quick Buy is faster. Deep Research is for the “which one, and
              why?” phase.
            </p>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}

      <section id="quick-buy-mode" className="bw-section">
        <header className="bw-sec-head" data-reveal>
          <p className="bw-kicker">03 · Quick Buy</p>
          <h2>Say what you want. Get the link. Skip the essay.</h2>
          <p className="bw-lead">
            Quick Buy is the express checkout of the app. It maps your sentence into buying
            parameters, pulls live prices through crawler links, and ranks the shortlist with
            stacked signals — not whatever happened to be listed first.
          </p>
        </header>

        <div className="bw-flow" data-reveal-group>
          <div className="bw-flow-step" data-step="STEP 01" data-reveal-item>
            <h4>Your sentence</h4>
            <p>“Wireless headphones under ₹5,000 with ANC and USB-C.” Normal human words.</p>
          </div>
          <div className="bw-flow-step" data-step="STEP 02" data-reveal-item>
            <h4>Checkout parameters</h4>
            <p>Budget, category, must-have features, and exclusions become structured fields.</p>
          </div>
          <div className="bw-flow-step" data-step="STEP 03" data-reveal-item>
            <h4>Live price crawl</h4>
            <p>Autonomous buy links and live crawler price scraping pull current offers.</p>
          </div>
          <div className="bw-flow-step" data-step="STEP 04" data-reveal-item>
            <h4>Ranked picks</h4>
            <p>Stacked ranking and top-seller prioritization hand you the shortlist and links.</p>
          </div>
        </div>

        <div className="bw-table-wrap" data-reveal>
          <table className="bw-table">
            <thead>
              <tr>
                <th>Building block</th>
                <th>What it does for you</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Express parameter mapper</td>
                <td>Converts a messy request into clean buying constraints.</td>
              </tr>
              <tr>
                <td>Autonomous buy-link generation</td>
                <td>Turns each candidate into a place you can actually check out.</td>
              </tr>
              <tr>
                <td>Live crawler price scraping</td>
                <td>Fetches current prices instead of trusting a stale snippet.</td>
              </tr>
              <tr>
                <td>Stacked ranking + top-seller signal</td>
                <td>Keeps relevant, proven picks at the top of the list.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="bw-callout" data-reveal>
          <Zap className="bw-icon bw-callout-icon" aria-hidden="true" />
          <div>
            <p>
              <strong>Shortcut:</strong> Quick Buy also has its own button in the chat header and a
              dedicated <code>/quick-buy</code> route, so you can jump straight to the fast lane.
            </p>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}

      <section id="quick-food-mode" className="bw-section">
        <header className="bw-sec-head" data-reveal>
          <p className="bw-kicker">04 · Quick Food</p>
          <h2>Lunch is not a research paper. Quick Food knows.</h2>
          <p className="bw-lead">
            Quick Food is built for the “I am hungry right now” question. It maps where you are and
            what is available nearby, then brings back local restaurants, current offers, and
            festive deals without ten tabs of searching.
          </p>
        </header>

        <div className="bw-grid-2" data-reveal-group>
          <div className="bw-card" data-reveal-item>
            <h4>What it maps</h4>
            <ul className="bw-list" style={{ marginTop: 12, marginBottom: 0 }}>
              <li>Your location and the local restaurant catalogue around it.</li>
              <li>The craving: cuisine, dish, dietary preference, or mood.</li>
              <li>Budget, timing, and live offers or festive deals.</li>
            </ul>
          </div>
          <div className="bw-card" data-reveal-item>
            <h4>What it returns</h4>
            <ul className="bw-checklist" style={{ marginTop: 12, marginBottom: 0 }}>
              <li>Nearby options from the local dataset, not random web pages.</li>
              <li>Offers and deals attached to the result.</li>
              <li>A quick path to order without rereading your own prompt.</li>
            </ul>
          </div>
        </div>

        <div className="bw-callout" data-reveal>
          <UtensilsCrossed className="bw-icon bw-callout-icon" aria-hidden="true" />
          <div>
            <p>
              <strong>Good to know:</strong> Quick Food depends on local catalogue coverage and
              location, so results reflect what is live in your area right now.
            </p>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}

      <section id="virtual-wardrobe" className="bw-section">
        <header className="bw-sec-head" data-reveal>
          <p className="bw-kicker">05 · Virtual Wardrobe</p>
          <h2>Try the fit before you commit to the parcel.</h2>
          <p className="bw-lead">
            Virtual Wardrobe closes the gap between “cute on the model” and “right on me”. Upload a
            photo, pick a piece, and use interactive overlays, fit profiling, and copilot tools to
            see how it actually comes together.
          </p>
        </header>

        <div className="bw-grid-3" data-reveal-group>
          <div className="bw-card" data-reveal-item>
            <Shirt className="bw-icon" aria-hidden="true" />
            <h4 style={{ marginTop: 12 }}>Visual overlays</h4>
            <p className="bw-mode-desc">
              Try looks on interactively and compare pieces visually before buying.
            </p>
          </div>
          <div className="bw-card" data-reveal-item>
            <Layers className="bw-icon" aria-hidden="true" />
            <h4 style={{ marginTop: 12 }}>Fit profiling</h4>
            <p className="bw-mode-desc">
              Fit catalog parameter profiling keeps sizing structured instead of guesswork.
            </p>
          </div>
          <div className="bw-card" data-reveal-item>
            <Sparkles className="bw-icon" aria-hidden="true" />
            <h4 style={{ marginTop: 12 }}>Wardrobe copilot</h4>
            <p className="bw-mode-desc">
              Pair pieces, match accessories, and explore styling directions with a copilot.
            </p>
          </div>
        </div>

        <ol className="bw-steps" data-reveal>
          <li className="bw-step">
            <span className="bw-step-num">01</span>
            <div className="bw-step-body">
              <h4>Pick Virtual Wardrobe</h4>
              <p>Switch the mode in the header or head to the wardrobe route.</p>
            </div>
          </li>
          <li className="bw-step">
            <span className="bw-step-num">02</span>
            <div className="bw-step-body">
              <h4>Add your look</h4>
              <p>Upload a photo and choose the piece you want to try on.</p>
            </div>
          </li>
          <li className="bw-step">
            <span className="bw-step-num">03</span>
            <div className="bw-step-body">
              <h4>Check fit, styling, and accessories</h4>
              <p>Use overlays and fit profiles, then ask the copilot what pairs well.</p>
            </div>
          </li>
          <li className="bw-step">
            <span className="bw-step-num">04</span>
            <div className="bw-step-body">
              <h4>Buy with confidence</h4>
              <p>When the fit and the look both work, jump back to Quick Buy for the link.</p>
            </div>
          </li>
        </ol>
      </section>

      {/* ---------------------------------------------------------------- */}

      <section id="accounts-and-limits" className="bw-section">
        <header className="bw-sec-head" data-reveal>
          <p className="bw-kicker">06 · Accounts and limits</p>
          <h2>Guest first. Account when you are ready.</h2>
          <p className="bw-lead">
            You do not hit a login wall before your first question. Start as a guest, and when you
            want your shopping identity to follow you, sign in with Google.
          </p>
        </header>

        <div className="bw-table-wrap" data-reveal>
          <table className="bw-table">
            <thead>
              <tr>
                <th>Thing</th>
                <th>How it behaves</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Guest access</td>
                <td>Chat right away with a daily message limit.</td>
              </tr>
              <tr>
                <td>Google sign-in</td>
                <td>
                  OAuth 2.0 with PKCE. Sessions use an HttpOnly <code>bw_session</code> cookie and
                  server-side session records in Cloudflare D1.
                </td>
              </tr>
              <tr>
                <td>Temporary chat</td>
                <td>A scratch conversation for throwaway questions.</td>
              </tr>
              <tr>
                <td>Language</td>
                <td>English and Hindi, switchable in the app.</td>
              </tr>
              <tr>
                <td>Theme</td>
                <td>Light and dark themes. The docs you are reading are always dark.</td>
              </tr>
              <tr>
                <td>Shortcuts</td>
                <td>A keyboard shortcuts sheet lives in the sidebar user menu.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="bw-callout" data-reveal>
          <ShieldCheck className="bw-icon bw-callout-icon" aria-hidden="true" />
          <div>
            <p>
              <strong>Safety rule:</strong> never send passwords, full card numbers, OTPs, or private
              keys through chat. A shopping assistant does not need them to find a product.
            </p>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}

      <section id="architecture" className="bw-section">
        <header className="bw-sec-head" data-reveal>
          <p className="bw-kicker">07 · Architecture</p>
          <h2>Small stack. Few moving parts. All on Cloudflare.</h2>
          <p className="bw-lead">
            BuyWise AI is a Next.js 16 App Router app deployed to Cloudflare Workers through
            OpenNext. D1 is the database, Qwen is the model, Serper is the search layer, and Google
            OAuth is the front door.
          </p>
        </header>

        <div className="bw-table-wrap" data-reveal>
          <table className="bw-table">
            <thead>
              <tr>
                <th>Layer</th>
                <th>Choice</th>
                <th>Job</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Frontend</td>
                <td>Next.js 16.5.3 App Router, React 19.2.4, Tailwind CSS v4</td>
                <td>Chat shell, modes, wardrobe, docs, animations</td>
              </tr>
              <tr>
                <td>Runtime</td>
                <td>Cloudflare Workers via @opennextjs/cloudflare</td>
                <td>Serves buywiseai.pages.dev</td>
              </tr>
              <tr>
                <td>Data</td>
                <td>Cloudflare D1 + Drizzle ORM</td>
                <td>User data, sessions, conversations, app records</td>
              </tr>
              <tr>
                <td>Auth</td>
                <td>Google OAuth 2.0 PKCE + HttpOnly cookie</td>
                <td>Sign-in, sessions, guest-to-account upgrade</td>
              </tr>
              <tr>
                <td>AI</td>
                <td>Self-hosted Qwen 2.5 Coder, OpenAI-compatible</td>
                <td>Chat, tool routing, research, Critic loop</td>
              </tr>
              <tr>
                <td>Search</td>
                <td>Serper (Google Shopping + organic)</td>
                <td>Product data, prices, sources, local catalogue lookups</td>
              </tr>
              <tr>
                <td>Ops</td>
                <td>GitHub Actions, Wrangler, OpenNext build</td>
                <td>Typecheck, build, deploy, migrations, label gate</td>
              </tr>
            </tbody>
          </table>
        </div>

        <CodeBlock
          title="selected paths · main branch"
          code={`src/
├─ app/
│  ├─ layout.tsx                 # fonts, providers, metadata
│  ├─ globals.css                # Tailwind v4 + theme tokens
│  ├─ page.tsx                   # chat home
│  ├─ sitemap.ts                 # /, /login, /signup, /docs, /docs/whatsnew
│  ├─ docs/                      # this documentation (layout, page, docs.css)
│  │  └─ whatsnew/               # the build log
│  ├─ quick-buy/                 # Quick Buy route
│  └─ api/                       # chat, suggestions, auth, webhooks
├─ components/
│  ├─ chat/                      # Sidebar, ChatWindow, composer, messages
│  ├─ onboarding/                # CanvasOnboardingTour
│  ├─ docs/                      # DocsShell + docs-nav data
│  └─ ThemeInitializer.tsx
├─ contexts/                     # theme, auth, premium, i18n, app mode
└─ lib/                          # db, auth, ai, search, helpers
.github/workflows/               # ci.yml, deploy.yml, label gate, watcher, CodeQL
cloudflare/pages-proxy/          # edge proxy worker
docs/GITHUB_ISSUES_WORKFLOW.md   # issue-first rules
scripts/                         # repo checks + Go route helper
messages/                        # English + Hindi copy`}
        />

        <div className="bw-grid-2" data-reveal-group>
          <div className="bw-card" data-reveal-item>
            <h4>A chat request, end to end</h4>
            <ol className="bw-steps" style={{ marginTop: 10 }}>
              <li className="bw-step">
                <span className="bw-step-num">01</span>
                <div className="bw-step-body">
                  <p>Composer sends your message with the active mode from the chat header.</p>
                </div>
              </li>
              <li className="bw-step">
                <span className="bw-step-num">02</span>
                <div className="bw-step-body">
                  <p>Auth resolves the session cookie, or treats the request as a guest.</p>
                </div>
              </li>
              <li className="bw-step">
                <span className="bw-step-num">03</span>
                <div className="bw-step-body">
                  <p>Mode routing picks the tool chain: search, crawler, research, or wardrobe.</p>
                </div>
              </li>
              <li className="bw-step">
                <span className="bw-step-num">04</span>
                <div className="bw-step-body">
                  <p>Qwen streams the answer; Deep Research runs the Critic before finalising.</p>
                </div>
              </li>
            </ol>
          </div>
          <div className="bw-card" data-reveal-item>
            <h4>Things that are intentionally not here</h4>
            <ul className="bw-list" style={{ marginTop: 12 }}>
              <li>
                <strong>No Supabase or Prisma.</strong> The database moved to Cloudflare D1 + Drizzle.
              </li>
              <li>
                <strong>No Gemini or Groq in the runtime.</strong> Old references are historical.
              </li>
              <li>
                <strong>No Go route on main.</strong> The experimental handler was closed in issue
                #10; <code>npm run build:go</code> still exists for optional local work.
              </li>
              <li>
                <strong>No unlabelled pull requests.</strong> The gate blocks them.
              </li>
            </ul>
            <p className="bw-mode-foot" style={{ marginTop: 16 }}>
              Source of truth · AGENTS.md + src/app
            </p>
          </div>
        </div>

        <div className="bw-callout" data-reveal>
          <Database className="bw-icon bw-callout-icon" aria-hidden="true" />
          <div>
            <p>
              <strong>Deploy target:</strong> <code>https://buywiseai.pages.dev</code>. Pushing to{" "}
              <code>main</code> triggers the deploy workflow after CI passes. Every remote change
              is tracked in an issue.
            </p>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}

      <section id="issue-first-workflow" className="bw-section">
        <header className="bw-sec-head" data-reveal>
          <p className="bw-kicker">08 · Issue-first workflow</p>
          <h2>No issue? No work. This repo means it.</h2>
          <p className="bw-lead">
            Every change starts with an issue that has a type, labels, and a milestone. A GitHub
            Action enforces the rules on every pull request, so the workflow is not a poster on a
            wall — it is a gate.
          </p>
        </header>

        <ol className="bw-steps" data-reveal>
          <li className="bw-step">
            <span className="bw-step-num">01</span>
            <div className="bw-step-body">
              <h4>Search before you open</h4>
              <p>Check existing issues first. Duplicate tickets get closed, not rewarded.</p>
            </div>
          </li>
          <li className="bw-step">
            <span className="bw-step-num">02</span>
            <div className="bw-step-body">
              <h4>Pick a type</h4>
              <p>
                Bug, Feature, or Task. The title carries the outcome:{" "}
                <code>[Type] Imperative outcome</code>, 72 characters or fewer.
              </p>
            </div>
          </li>
          <li className="bw-step">
            <span className="bw-step-num">03</span>
            <div className="bw-step-body">
              <h4>Add label facets and a milestone</h4>
              <p>
                One type, one to two areas, one status, one priority or severity. Three to six labels
                is the sweet spot; eight is the hard ceiling. A milestone is required.
              </p>
            </div>
          </li>
          <li className="bw-step">
            <span className="bw-step-num">04</span>
            <div className="bw-step-body">
              <h4>Branch from main</h4>
              <p>
                Use <code>type/issue-number-description</code>, for example{" "}
                <code>feature/24-docs-whatsnew-gsap</code>.
              </p>
            </div>
          </li>
          <li className="bw-step">
            <span className="bw-step-num">05</span>
            <div className="bw-step-body">
              <h4>Commit with intent</h4>
              <p>
                Conventional Commits, 72 characters or fewer. The subject says what changed; the
                body explains why.
              </p>
            </div>
          </li>
          <li className="bw-step">
            <span className="bw-step-num">06</span>
            <div className="bw-step-body">
              <h4>Link the issue in the PR</h4>
              <p>
                Write <code>Closes #24</code> for the issue this PR finishes, or <code>Refs #24</code>{" "}
                for related work. Then fill the PR template and wait for the gate.
              </p>
            </div>
          </li>
        </ol>

        <h3 data-reveal>The label map</h3>
        <div className="bw-legend" data-reveal-group>
          <div className="bw-legend-item" data-reveal-item>
            <strong>Type · pick one</strong>
            <code>type/feature</code> · <code>type/bug</code> · <code>type/chore</code> ·{" "}
            <code>type/docs</code> · <code>type/perf</code> · <code>type/refactor</code> ·{" "}
            <code>type/security</code> · <code>type/support</code>
          </div>
          <div className="bw-legend-item" data-reveal-item>
            <strong>Area · pick one or two</strong>
            <code>area/ui</code> · <code>area/app</code> · <code>area/api</code> ·{" "}
            <code>area/data</code> · <code>area/workflow</code> · <code>area/ci</code> ·{" "}
            <code>area/docs</code> · <code>area/security</code> · <code>area/testing</code> ·{" "}
            <code>area/config</code>
          </div>
          <div className="bw-legend-item" data-reveal-item>
            <strong>Status · pick one</strong>
            <code>status/needs-triage</code> · <code>status/needs-repro</code> ·{" "}
            <code>status/needs-design</code> · <code>status/in-progress</code> ·{" "}
            <code>status/in-review</code> · <code>status/blocked</code> ·{" "}
            <code>status/verified</code> · <code>status/stale</code>
          </div>
          <div className="bw-legend-item" data-reveal-item>
            <strong>Priority · pick one</strong>
            <code>priority/low</code> · <code>priority/medium</code> ·{" "}
            <code>priority/high</code> · <code>priority/critical</code>
          </div>
          <div className="bw-legend-item" data-reveal-item>
            <strong>Severity · bugs when needed</strong>
            <code>severity/low</code> · <code>severity/medium</code> ·{" "}
            <code>severity/high</code> · <code>severity/critical</code>
          </div>
          <div className="bw-legend-item" data-reveal-item>
            <strong>Platform · scope when relevant</strong>
            <code>platform/web</code> · <code>platform/windows</code> ·{" "}
            <code>platform/macos</code> · <code>platform/linux</code> ·{" "}
            <code>platform/ios</code> · <code>platform/android</code>
          </div>
        </div>

        <h3 data-reveal>Automation that has your back</h3>
        <div className="bw-grid-2" data-reveal-group>
          <div className="bw-card" data-reveal-item>
            <div className="bw-mode-top">
              <h4>Push webhook auto-issues</h4>
              <span className="bw-badge">live</span>
            </div>
            <p className="bw-mode-desc" style={{ marginTop: 10 }}>
              Every push to a non-default branch hits{" "}
              <code>/api/webhooks/github</code>. The route verifies the HMAC signature, then opens a
              Task issue with the branch, commit list, and compare link. It files it under{" "}
              <strong>Repository updates</strong> with{" "}
              <code>type/chore</code>, <code>area/ci</code>, <code>status/needs-triage</code>, and{" "}
              <code>priority/low</code>. Tag pushes, branch deletes, and empty commits are ignored.
            </p>
          </div>
          <div className="bw-card" data-reveal-item>
            <div className="bw-mode-top">
              <h4>OpenMySet upstream watcher</h4>
              <span className="bw-badge">rolling</span>
            </div>
            <p className="bw-mode-desc" style={{ marginTop: 10 }}>
              A scheduled workflow compares <code>.github/openset-sync.json</code> with{" "}
              <code>engrtarun/OpenMySet@main</code>. When upstream moves, it opens or updates one
              rolling issue — <code>[Task] OpenMySet upstream update available</code> — tagged{" "}
              <code>type/chore</code>, <code>area/workflow</code>, <code>area/ci</code>,{" "}
              <code>status/needs-triage</code>, and <code>priority/medium</code>. It never pushes
              code by itself.
            </p>
          </div>
        </div>

        <div className="bw-callout" data-reveal>
          <GitBranch className="bw-icon bw-callout-icon" aria-hidden="true" />
          <div>
            <p>
              <strong>Two milestones hold the work:</strong> <code>Issue-first workflow &amp; agent
              tracking</code> (#1) and <code>Repository updates</code> (#2). Every issue must belong
              to one of them.
            </p>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}

      <section id="pull-requests-and-the-gate" className="bw-section">
        <header className="bw-sec-head" data-reveal>
          <p className="bw-kicker">09 · Pull requests and the gate</p>
          <h2>The gate that keeps tickets honest.</h2>
          <p className="bw-lead">
            The <code>Issue &amp; label gate</code> workflow runs when a pull request is opened,
            edited, reopened, synced, labelled, unlabelled, or marked ready for review. Drafts are
            skipped. Everything else has to prove it belongs to a real ticket.
          </p>
        </header>

        <div className="bw-table-wrap" data-reveal>
          <table className="bw-table">
            <thead>
              <tr>
                <th>Gate check</th>
                <th>What fails the PR</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Linked issue</td>
                <td>No <code>Closes #N</code> / <code>Refs #N</code>, or the issue is from another repo.</td>
              </tr>
              <tr>
                <td>Issue is open and typed</td>
                <td>The linked issue is closed, is a pull request, or has no issue type.</td>
              </tr>
              <tr>
                <td>Milestone</td>
                <td>The linked issue has no milestone.</td>
              </tr>
              <tr>
                <td>Type label</td>
                <td>No <code>type/*</code> label, or more than one.</td>
              </tr>
              <tr>
                <td>Area labels</td>
                <td>Zero <code>area/*</code> labels, or more than two.</td>
              </tr>
              <tr>
                <td>Status and priority</td>
                <td>More than one <code>status/*</code>, or more than one priority or severity label.</td>
              </tr>
              <tr>
                <td>Label count</td>
                <td>More than eight labels on the issue in total.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="bw-grid-2" data-reveal-group>
          <div className="bw-card" data-reveal-item>
            <h4>PR template sections</h4>
            <ul className="bw-checklist" style={{ marginTop: 12, marginBottom: 0 }}>
              <li>Summary</li>
              <li>Linked issue</li>
              <li>Milestone and labels</li>
              <li>Changes</li>
              <li>Verification</li>
              <li>Risk and rollout</li>
              <li>Checklist</li>
            </ul>
          </div>
          <div className="bw-card" data-reveal-item>
            <h4>CI and deploy checks</h4>
            <ul className="bw-checklist" style={{ marginTop: 12, marginBottom: 0 }}>
              <li>
                <code>npx tsc --noEmit</code> on every pull request.
              </li>
              <li>
                <code>npm run build</code> and <code>opennextjs-cloudflare build</code>.
              </li>
              <li>An optional Go health-route check when the handler exists.</li>
              <li>
                Push to <code>main</code>: D1 migrations, <code>npm run deploy</code>, secrets sync,
                Pages proxy deploy.
              </li>
            </ul>
          </div>
        </div>

        <div className="bw-callout" data-reveal>
          <ShieldCheck className="bw-icon bw-callout-icon" aria-hidden="true" />
          <div>
            <p>
              <strong>Worked example:</strong> this documentation shipped as issue #24 on branch{" "}
              <code>feature/24-docs-whatsnew-gsap</code>, with labels <code>type/feature</code>,{" "}
              <code>area/docs</code>, <code>area/ui</code>, and <code>priority/high</code> under the{" "}
              <strong>Repository updates</strong> milestone. The PR links it with{" "}
              <code>Closes #24</code>.
            </p>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}

      <section id="commands" className="bw-section">
        <header className="bw-sec-head" data-reveal>
          <p className="bw-kicker">10 · Commands</p>
          <h2>Clone, install, run. The normal way.</h2>
          <p className="bw-lead">
            You need Node.js 22 or newer. The app runs on Next.js 16 with Tailwind CSS v4. Copy the
            environment file, add your keys, and start the dev server.
          </p>
        </header>

        <CodeBlock
          title="terminal · local development"
          code={`git clone https://github.com/engrtarun/BuywiseAi.git
cd BuywiseAi
npm install
# create .dev.vars with QWEN_API_KEY, SERPER_API_KEY, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET
npm run dev                 # http://localhost:3000

npm run dev:go              # optional Go route handler experiment
npm run preview             # build + preview in the Workers runtime`}
        />

        <div className="bw-table-wrap" data-reveal>
          <table className="bw-table">
            <thead>
              <tr>
                <th>Script</th>
                <th>What it does</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>npm run dev</code></td>
                <td>Starts the Next.js dev server.</td>
              </tr>
              <tr>
                <td><code>npm run dev:go</code></td>
                <td>Runs the optional Go route sidecar for local experiments.</td>
              </tr>
              <tr>
                <td><code>npm run build</code></td>
                <td>Production build. <code>prebuild</code> cleans generated Go routes first.</td>
              </tr>
              <tr>
                <td><code>npm run build:go</code></td>
                <td>Builds the optional Go helper.</td>
              </tr>
              <tr>
                <td><code>npm run start</code> / <code>start:go</code></td>
                <td>Starts the production server, with or without Go routes.</td>
              </tr>
              <tr>
                <td><code>npm run lint</code></td>
                <td>Next.js ESLint checks.</td>
              </tr>
              <tr>
                <td><code>npm test</code></td>
                <td>Runs <code>node --test &quot;tests/**/*.test.mjs&quot;</code>.</td>
              </tr>
              <tr>
                <td><code>npm run check</code></td>
                <td>Syntax-checks the repo scripts.</td>
              </tr>
              <tr>
                <td><code>npm run preview</code></td>
                <td>Builds and previews with the OpenNext Cloudflare runtime.</td>
              </tr>
              <tr>
                <td><code>npm run deploy</code></td>
                <td>Deploys the Cloudflare Worker (used by the deploy workflow).</td>
              </tr>
              <tr>
                <td><code>npm run cf:migrate</code></td>
                <td>Applies D1 migrations.</td>
              </tr>
              <tr>
                <td><code>npm run db:generate</code></td>
                <td>Generates Drizzle migrations.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 data-reveal>Environment and configuration</h3>
        <div className="bw-table-wrap" data-reveal>
          <table className="bw-table">
            <thead>
              <tr>
                <th>Variable</th>
                <th>Purpose</th>
                <th>Where it lives</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>QWEN_API_KEY</code></td>
                <td>Auth key for the OpenAI-compatible Qwen endpoint. <code>LLM_API_KEY</code> is accepted as a fallback.</td>
                <td>Secret · local <code>.dev.vars</code> / Worker secret</td>
              </tr>
              <tr>
                <td><code>QWEN_BASE_URL</code></td>
                <td>Optional base URL override. When empty, the app resolves the endpoint from <code>QWEN_ENDPOINT_URL</code> or the default endpoint JSON.</td>
                <td>Optional Worker secret</td>
              </tr>
              <tr>
                <td><code>QWEN_MODEL</code></td>
                <td>Optional model override. Defaults to <code>qwen2.5-coder:7b</code>.</td>
                <td>Optional</td>
              </tr>
              <tr>
                <td><code>QWEN_ENDPOINT_URL</code></td>
                <td>Where to fetch the live endpoint JSON when <code>QWEN_BASE_URL</code> is not set.</td>
                <td>Optional</td>
              </tr>
              <tr>
                <td><code>SERPER_API_KEY</code></td>
                <td>Google Shopping and organic search results. Numbered keys like <code>SERPER_API_KEY_1</code> are also supported.</td>
                <td>Secret · local <code>.dev.vars</code></td>
              </tr>
              <tr>
                <td><code>GOOGLE_CLIENT_ID</code> / <code>GOOGLE_CLIENT_SECRET</code></td>
                <td>Google OAuth client credentials.</td>
                <td>Secret · local <code>.dev.vars</code> / Worker secrets</td>
              </tr>
              <tr>
                <td><code>UPSTASH_VECTOR_REST_URL</code> / <code>UPSTASH_VECTOR_REST_TOKEN</code></td>
                <td>Optional Upstash Vector credentials for the semantic cache.</td>
                <td>Optional Worker secrets</td>
              </tr>
              <tr>
                <td><code>NEXT_PUBLIC_SITE_URL</code></td>
                <td>Canonical site URL. Defaults to <code>https://buywiseai.pages.dev</code>.</td>
                <td>Build env</td>
              </tr>
              <tr>
                <td><code>GITHUB_AUTO_ISSUE_TOKEN</code></td>
                <td>Token used by the push webhook to create Task issues.</td>
                <td>Worker secret · synced from <code>AUTO_ISSUE_TOKEN</code></td>
              </tr>
              <tr>
                <td><code>GITHUB_WEBHOOK_SECRET</code></td>
                <td>Verifies GitHub webhook HMAC signatures.</td>
                <td>Worker secret · synced from <code>WEBHOOK_SECRET</code></td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="bw-callout" data-reveal>
          <Terminal className="bw-icon bw-callout-icon" aria-hidden="true" />
          <div>
            <p>
              <strong>Before you open a PR:</strong> run <code>npx tsc --noEmit</code>,{" "}
              <code>npm run lint</code> if the tooling is available, and <code>npm run build</code>.
              Then paste the real result into the Verification section of the PR template.
            </p>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}

      <section id="faq" className="bw-section">
        <header className="bw-sec-head" data-reveal>
          <p className="bw-kicker">11 · FAQ</p>
          <h2>Questions people ask before they click.</h2>
          <p className="bw-lead">
            Short answers, straight to the point. If yours is missing, open an issue with the{" "}
            <code>type/support</code> or <code>type/docs</code> label — real questions make the docs
            better.
          </p>
        </header>

        <div className="bw-faq" data-reveal-group>
          {FAQS.map((item) => (
            <details key={item.q} data-reveal-item>
              <summary>
                <span>{item.q}</span>
                <Info className="bw-icon bw-faq-icon" aria-hidden="true" />
              </summary>
              <div className="bw-faq-body">
                <p>{item.a}</p>
              </div>
            </details>
          ))}
        </div>

        <div className="bw-cta-band" data-reveal>
          <div>
            <h3>Curious how we got here?</h3>
            <p>
              What&apos;s New is the build log: ten short chapters, the open issues, the shipped
              tickets, and the receipts behind every claim.
            </p>
          </div>
          <div className="bw-cta-actions">
            <Link href="/docs/whatsnew" className="bw-btn bw-btn-primary">
              Read What&apos;s New
              <ArrowRight className="bw-icon bw-icon-sm" aria-hidden="true" />
            </Link>
            <a
              href={NEW_ISSUE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bw-btn bw-btn-ghost"
            >
              Open an issue
              <ArrowUpRight className="bw-icon bw-icon-sm" aria-hidden="true" />
            </a>
          </div>
        </div>

        <p className="bw-mode-foot" style={{ marginTop: 18 }}>
          <Search className="bw-icon bw-icon-sm" aria-hidden="true" style={{ display: "inline", verticalAlign: "-2px", marginRight: 6 }} />
          Tip · press <kbd className="bw-kbd">⌘K</kbd> or <kbd className="bw-kbd">Ctrl K</kbd> anywhere in the docs to search.
        </p>
      </section>
    </article>
  );
}
