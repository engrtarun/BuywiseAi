import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  GitPullRequest,
  Search,
  Sparkles,
} from "lucide-react";

export const metadata: Metadata = {
  title: "What's New",
  description:
    "The BuyWise AI build log: ten short chapters on five shopping modes, Deep Research, Cloudflare D1, the issue-first workflow, the docs launch, and the open issues that come next.",
  alternates: {
    canonical: "/docs/whatsnew",
  },
  openGraph: {
    title: "What's New · BuyWise AI",
    description:
      "One box, five modes, and a paper trail. Read the BuyWise AI build log like a story, then check the issue ledger.",
    url: "/docs/whatsnew",
    siteName: "BuyWise AI",
    type: "article",
  },
};

const GITHUB_URL = "https://github.com/engrtarun/BuywiseAi";
const NEW_ISSUE_URL = `${GITHUB_URL}/issues/new/choose`;

type LedgerState = "open" | "closed" | "merged";

type LedgerEntry = {
  n: number;
  kind: "issue" | "pull";
  state: LedgerState;
  stateLabel: string;
  title: string;
  body: string;
  tags: string[];
};

const OPEN_ISSUES: LedgerEntry[] = [
  {
    n: 23,
    kind: "issue",
    state: "open",
    stateLabel: "Open",
    title: "[Bug] Fix dialog, focus, motion accessibility",
    body: "Focus trapping, scroll lock, and reduced-motion behavior for dialogs. The unglamorous accessibility pass that makes everything else usable.",
    tags: ["type/bug", "area/ui", "priority/high", "platform/web", "milestone · Repository updates"],
  },
  {
    n: 22,
    kind: "issue",
    state: "open",
    stateLabel: "Open",
    title: "[Task] Apply blackstudy design and copy rules to UI",
    body: "Carrying the design system and anti-slop copy rules across the rest of the interface, not just the new docs.",
    tags: ["type/refactor", "area/ui", "status/needs-design", "priority/medium", "platform/web"],
  },
  {
    n: 21,
    kind: "issue",
    state: "open",
    stateLabel: "Open",
    title: "[Feature] Make phone view primary BuyWise UI",
    body: "The next big interface lift: treat the phone layout as the main experience instead of a squeezed desktop view.",
    tags: ["type/feature", "area/ui", "status/needs-design", "priority/high", "platform/web"],
  },
  {
    n: 20,
    kind: "issue",
    state: "open",
    stateLabel: "Open",
    title: "Push auto-issue · main at 969f41e",
    body: "Opened by the signed push webhook after a commit landed on main. Proof that automation also watches the trunk.",
    tags: ["type/chore", "area/ci", "status/needs-triage", "priority/low", "milestone · Repository updates"],
  },
  {
    n: 18,
    kind: "issue",
    state: "open",
    stateLabel: "Open",
    title: "Push auto-issue · chore/issue-16-openset-upstream-watcher",
    body: "Opened automatically when the watcher work was pushed. The webhook does not care whether the branch is fancy.",
    tags: ["type/chore", "area/ci", "status/needs-triage", "priority/low"],
  },
  {
    n: 17,
    kind: "issue",
    state: "open",
    stateLabel: "Open",
    title: "[Feature] Make IndexedDB structured client store",
    body: "A structured browser-side store is still on paper: needs design, high priority, and a careful migration path.",
    tags: ["type/feature", "area/app", "area/data", "status/needs-design", "priority/high", "platform/web"],
  },
];

const CLOSED_ENTRIES: LedgerEntry[] = [
  {
    n: 24,
    kind: "issue",
    state: "closed",
    stateLabel: "Shipped",
    title: "[Feature] Add docs and What's New pages with GSAP motion",
    body: "This page, and the docs it lives in. New /docs and /docs/whatsnew routes, GSAP progress and reveals, mobile drawer, search dialog, sidebar links, sitemap entries.",
    tags: ["type/feature", "area/docs", "area/ui", "priority/high", "milestone · Repository updates"],
  },
  {
    n: 19,
    kind: "pull",
    state: "merged",
    stateLabel: "Merged PR",
    title: "feat(workflow): add OpenMySet upstream watcher and CodeQL",
    body: "The pull request behind issue #16. Added the rolling upstream issue watcher and CodeQL scanning.",
    tags: ["pull request", "merged"],
  },
  {
    n: 16,
    kind: "issue",
    state: "closed",
    stateLabel: "Done",
    title: "[Feature] Complete OpenMySet adoption: upstream update watcher + CodeQL",
    body: "Closed through PR #19. Upstream changes now arrive as one rolling issue instead of surprise diffs.",
    tags: ["type/feature", "area/workflow", "area/ci", "status/in-progress", "priority/high"],
  },
  {
    n: 15,
    kind: "issue",
    state: "closed",
    stateLabel: "Done",
    title: "Webhook smoke test",
    body: "A small chore issue used to prove the webhook plumbing before trusting it with real branches.",
    tags: ["type/chore", "area/ci", "area/workflow"],
  },
  {
    n: 14,
    kind: "pull",
    state: "merged",
    stateLabel: "Merged PR",
    title: "feat(webhook): add signed push webhook auto-issues and repo references",
    body: "The pull request behind issue #13. Every non-default branch push becomes a Task issue with a compare link.",
    tags: ["pull request", "merged"],
  },
  {
    n: 13,
    kind: "issue",
    state: "closed",
    stateLabel: "Done",
    title: "[Feature] Add push webhook auto-issues and repo references",
    body: "Closed through PR #14. HMAC-signed, deployed, and already filing issues like #18 and #20.",
    tags: ["type/feature", "area/ci", "area/docs", "priority/high"],
  },
  {
    n: 12,
    kind: "pull",
    state: "merged",
    stateLabel: "Merged PR",
    title: "feat(workflow): adopt issue-first workflow and agent tracking kit",
    body: "The pull request behind issue #11. It brought the label taxonomy, milestones, PR template, and governance gate.",
    tags: ["pull request", "merged"],
  },
  {
    n: 11,
    kind: "issue",
    state: "closed",
    stateLabel: "Done",
    title: "Adopt issue-first workflow and agent tracking from OpenMySet",
    body: "Closed through PR #12. The rule that every change starts with a typed, labelled, milestoned issue.",
    tags: ["type/feature", "area/workflow", "status/in-progress", "priority/high"],
  },
  {
    n: 10,
    kind: "issue",
    state: "closed",
    stateLabel: "Not merged",
    title: "Experimental Go route handler",
    body: "Closed without landing on main. The optional Go experiment did not earn a permanent place in the runtime.",
    tags: ["experiment", "closed"],
  },
];

const EARLY_HISTORY: { n: number; text: string }[] = [
  { n: 9, text: "chore: repo cleanup, documentation update, and Next.js route modernization." },
  { n: 8, text: "fix: use a valid Gemini model (gemini-3.5-flash-lite) before the Qwen migration." },
  { n: 7, text: "fix: stream chat responses through the Gemini fallback path." },
  { n: 6, text: "fix: TypeScript build errors in the Quick Buy flow." },
  { n: 5, text: "fix: restore binary sound assets." },
  {
    n: 4,
    text: "feat: Google OAuth + Cloudflare D1 backend, replacing Supabase and its auth layer.",
  },
  { n: 3, text: "chore: deployment config cleanup after moving off Netlify." },
  { n: 2, text: "fix: remove leftover Vercel configuration." },
  { n: 1, text: "chore: merge the tmain development branch into main." },
];

function tagClass(tag: string): string {
  if (
    tag.includes("priority/high") ||
    tag.includes("priority/critical") ||
    tag.includes("milestone")
  ) {
    return "bw-tag is-hot";
  }
  if (tag === "merged" || tag === "pull request") {
    return "bw-tag is-info";
  }
  if (tag === "closed" || tag === "experiment" || tag === "Not merged") {
    return "bw-tag";
  }
  return "bw-tag";
}

function stateClass(state: LedgerState): string {
  if (state === "open") return "bw-state is-open";
  if (state === "merged") return "bw-state is-merged";
  return "bw-state is-closed";
}

function LedgerCard({ entry }: { entry: LedgerEntry }) {
  const href = `${GITHUB_URL}/${entry.kind === "pull" ? "pull" : "issues"}/${entry.n}`;
  return (
    <article
      className={`bw-issue-card${entry.kind === "pull" ? " is-pull" : ""}`}
      data-reveal-item
    >
      <div className="bw-issue-top">
        <span className="bw-issue-num">
          {entry.kind === "pull" ? "PR" : "ISSUE"} #{entry.n}
        </span>
        <span className={stateClass(entry.state)}>{entry.stateLabel}</span>
      </div>
      <a
        className="bw-issue-title"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
      >
        {entry.title}
      </a>
      <p className="bw-issue-body">{entry.body}</p>
      <div className="bw-tags">
        {entry.tags.map((tag) => (
          <span key={tag} className={tagClass(tag)}>
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}

export default function WhatsNewPage() {
  return (
    <article className="bw-article">
      <header id="opening" className="bw-hero" data-hero>
        <p className="bw-hero-eyebrow" data-hero-item>
          What&apos;s New · The build log · 10 chapters
        </p>
        <h1 data-hero-item>
          One box. Five modes.
          <br />
          <span className="bw-accent-text">And a paper trail.</span>
        </h1>
        <p className="bw-hero-lead" data-hero-item>
          This is not a changelog that reads like a tax form. It is the story of how BuyWise AI
          learned to shop, argue with itself, read a street name, and say no to unticketed pull
          requests. Ten short chapters. Every claim has an issue number.
        </p>
        <div className="bw-hero-actions" data-hero-item>
          <a href="#chapter-1" className="bw-btn bw-btn-primary">
            Read it like a story
            <ArrowDown className="bw-icon bw-icon-sm" aria-hidden="true" />
          </a>
          <a href="#issue-ledger" className="bw-btn bw-btn-ghost">
            Skip to the receipts
            <ArrowRight className="bw-icon bw-icon-sm" aria-hidden="true" />
          </a>
        </div>
        <dl className="bw-hero-meta" data-hero-item>
          <div>
            <dt>Chapters</dt>
            <dd>10 short reads · about 8 minutes</dd>
          </div>
          <div>
            <dt>Receipts</dt>
            <dd>21 issues · 3 merged pull requests</dd>
          </div>
          <div>
            <dt>Snapshot</dt>
            <dd>December 28, 2026 · main branch</dd>
          </div>
        </dl>
      </header>

      <section className="bw-section" data-reveal>
        <div className="bw-story">
          <p>
            You type what you want. The box thinks. The box answers. It sounds simple — until the
            answer ignores your budget, treats a marketing slogan as a spec, and forgets your shoe
            size before you finish reading.
          </p>
          <p>
            BuyWise AI exists to make that box less confident and more correct. This page is its
            build log. Not a press release, not a wall of version bumps. It is what changed, why it
            changed, and the tickets you can open to check.
          </p>
          <p>
            Read it in order like a story, or jump straight to the issue ledger for the receipts.
            Either way, you will know exactly where the product stands today — including what has
            not shipped yet.
          </p>
        </div>
      </section>

      {/* ------------------------------ Chapter 1 ------------------------------ */}

      <section id="chapter-1" className="bw-section bw-chapter">
        <header className="bw-sec-head" data-reveal>
          <p className="bw-kicker">
            <span className="bw-chapter-no">Chapter 01</span> · The blank page
          </p>
          <h2>It started as a chat box with big plans.</h2>
        </header>

        <p className="bw-beat" data-reveal>
          Every product starts as a folder with ambition. BuyWise started as a shopping assistant:
          one input, one model, one search call, and a lot of hoping. The first working version
          paired a Next.js chat shell with Supabase for auth and data, Gemini for streaming answers,
          and a search API for products.
        </p>
        <p className="bw-beat" data-reveal>
          It demoed well. Demos always do. Then real questions arrived — messy ones with budgets,
          sizes, “under ₹5,000”, “not that brand”, “will it fit?” — and the single-answer machine
          started sweating.
        </p>
        <p className="bw-beat" data-reveal>
          The fixes that followed were not glamorous: restoring missing sound assets (#5), chasing
          TypeScript errors in Quick Buy (#6), repairing streamed responses (#7), validating the
          model name (#8), and cleaning the whole repository before it collapsed under its own
          leftovers (#9).
        </p>
        <p className="bw-beat" data-reveal>
          Then came the load-bearing change: Google OAuth and a Cloudflare D1 backend replaced
          Supabase entirely (#4). Today the runtime answers with a self-hosted{" "}
          <strong>Qwen 2.5 Coder</strong> model behind an OpenAI-compatible endpoint, with{" "}
          <strong>Serper</strong> for live search. Older notes still mention Gemini and Groq. They
          are history, not architecture — which is exactly why the docs say so out loud.
        </p>
        <blockquote className="bw-quote" data-reveal>
          A demo answers one question. A product survives the second one.
          <cite>Chapter 01 · The blank page</cite>
        </blockquote>
      </section>

      {/* ------------------------------ Chapter 2 ------------------------------ */}

      <section id="chapter-2" className="bw-section bw-chapter">
        <header className="bw-sec-head" data-reveal>
          <p className="bw-kicker">
            <span className="bw-chapter-no">Chapter 02</span> · One box, five jobs
          </p>
          <h2>Shopping is not one question. So why would the answer be?</h2>
        </header>

        <p className="bw-beat" data-reveal>
          The early version had one setting: <em>answer</em>. That works for “what is a good
          laptop?” It falls apart for “find me this exact laptop under ₹60,000 and give me the
          link”, and it is useless for “what should I eat near me right now?”
        </p>
        <p className="bw-beat" data-reveal>
          So the chat grew five modes. <strong>Explore</strong> is the front door: a light,
          visual, browse-first space with a rotating showcase and suggestion prompts that refresh
          while you think. <strong>Deep Research</strong> handles expensive hardware decisions.{" "}
          <strong>Quick Buy</strong> turns a sentence into a ranked shortlist with live links.{" "}
          <strong>Quick Food</strong> looks at what is actually available around you.{" "}
          <strong>Virtual Wardrobe</strong> puts the outfit on before you buy it.
        </p>
        <p className="bw-beat" data-reveal>
          Five modes are not five products. They share one chat shell, one composer, one history,
          and one habit: you describe the mission in normal words, and the mode chooses the tools.
          The header toggle only exists because sometimes you want to steer.
        </p>
        <div className="bw-pills" data-reveal>
          <span className="bw-pill is-accent">Explore · browse first</span>
          <span className="bw-pill">Deep Research · spec heavy</span>
          <span className="bw-pill">Quick Buy · fast lane</span>
          <span className="bw-pill">Quick Food · local now</span>
          <span className="bw-pill">Virtual Wardrobe · fit first</span>
        </div>
      </section>

      {/* ------------------------------ Chapter 3 ------------------------------ */}

      <section id="chapter-3" className="bw-section bw-chapter">
        <header className="bw-sec-head" data-reveal>
          <p className="bw-kicker">
            <span className="bw-chapter-no">Chapter 03</span> · The Critic moves in
          </p>
          <h2>Deep Research grew a second opinion.</h2>
        </header>

        <p className="bw-beat" data-reveal>
          Asking a model for a laptop recommendation is easy. Asking it to be right about one is
          not. Deep Research treats the first answer as a draft that has to survive review.
        </p>
        <p className="bw-beat" data-reveal>
          The flow is simple to describe and slower on purpose: scope the question, gather real
          sources, write a structured comparison, then send it to a <strong>Critic agent</strong>.
          The Critic scores the draft and pushes for corrections. Multi-source factual validation
          checks claims against gathered evidence. Only then does the revised answer reach you.
        </p>
        <div className="bw-grid-3" data-reveal-group>
          <div className="bw-card" data-reveal-item>
            <Check className="bw-icon" aria-hidden="true" />
            <h4 style={{ marginTop: 12 }}>Draft</h4>
            <p className="bw-mode-desc">Candidates, specs, performance notes, and tradeoffs.</p>
          </div>
          <div className="bw-card" data-reveal-item>
            <Search className="bw-icon" aria-hidden="true" />
            <h4 style={{ marginTop: 12 }}>Critique</h4>
            <p className="bw-mode-desc">A judge score, contested claims, and gaps to fill.</p>
          </div>
          <div className="bw-card" data-reveal-item>
            <Sparkles className="bw-icon" aria-hidden="true" />
            <h4 style={{ marginTop: 12 }}>Revise</h4>
            <p className="bw-mode-desc">A final comparison backed by evidence, not vibes.</p>
          </div>
        </div>
        <p className="bw-beat" data-reveal>
          Repeated research hits a semantic cache so popular queries do not re-run the whole loop.
          Everything else waits its turn. It is slower than a one-shot answer. That is the feature.
        </p>
        <blockquote className="bw-quote" data-reveal>
          A confident paragraph is not a comparison. It is a draft with good posture.
          <cite>How we think about Deep Research</cite>
        </blockquote>
      </section>

      {/* ------------------------------ Chapter 4 ------------------------------ */}

      <section id="chapter-4" className="bw-section bw-chapter">
        <header className="bw-sec-head" data-reveal>
          <p className="bw-kicker">
            <span className="bw-chapter-no">Chapter 04</span> · The fast lane
          </p>
          <h2>Quick Buy stopped reading essays.</h2>
        </header>

        <p className="bw-beat" data-reveal>
          Sometimes you do not want a comparison. You want the link. Quick Buy was built for that
          mood, and it refuses to pad the answer with a lecture.
        </p>
        <p className="bw-beat" data-reveal>
          Its parameter mapper turns your sentence into checkout constraints: budget, category,
          must-have features, exclusions. Autonomous buy-link generation builds the doors. A live
          crawler scrapes prices at request time instead of trusting a stale snippet. Stacked
          ranking and top-seller prioritisation decide the order you see.
        </p>
        <div className="bw-flow" data-reveal-group>
          <div className="bw-flow-step" data-step="INPUT" data-reveal-item>
            <h4>“ANC headphones under ₹5,000”</h4>
            <p>A normal sentence with a budget and a wish.</p>
          </div>
          <div className="bw-flow-step" data-step="MAPPED" data-reveal-item>
            <h4>Budget + ANC + type</h4>
            <p>Messy words become structured parameters.</p>
          </div>
          <div className="bw-flow-step" data-step="PRICED" data-reveal-item>
            <h4>Live crawl</h4>
            <p>Current prices and buy links get pulled in.</p>
          </div>
          <div className="bw-flow-step" data-step="RANKED" data-reveal-item>
            <h4>Shortlist</h4>
            <p>Strong matches first, with the links ready.</p>
          </div>
        </div>
        <p className="bw-beat" data-reveal>
          The best answer to “where can I buy this?” is a price and a door. Quick Buy tries to hand
          you both. If you want the reasoning behind a choice instead, switch to Deep Research.
        </p>
      </section>

      {/* ------------------------------ Chapter 5 ------------------------------ */}

      <section id="chapter-5" className="bw-section bw-chapter">
        <header className="bw-sec-head" data-reveal>
          <p className="bw-kicker">
            <span className="bw-chapter-no">Chapter 05</span> · Your street, right now
          </p>
          <h2>Quick Food found your street.</h2>
        </header>

        <p className="bw-beat" data-reveal>
          At 1 pm, nobody wants a semantic comparison of restaurants. They want to know what is
          nearby, what is good today, and what deal is live before the hunger turns into anger.
        </p>
        <p className="bw-beat" data-reveal>
          Quick Food uses a real-time localised dataset mapper over live local restaurant
          catalogues. It surfaces best offers and festive deals alongside the choices, so the
          answer is grounded in what exists around you instead of a listicle from 2019.
        </p>
        <p className="bw-beat" data-reveal>
          It is deliberately narrow. Quick Food does not try to be Deep Research. It tries to get
          you fed.
        </p>
      </section>

      {/* ------------------------------ Chapter 6 ------------------------------ */}

      <section id="chapter-6" className="bw-section bw-chapter">
        <header className="bw-sec-head" data-reveal>
          <p className="bw-kicker">
            <span className="bw-chapter-no">Chapter 06</span> · A mirror, not a size chart
          </p>
          <h2>Virtual Wardrobe got a mirror.</h2>
        </header>

        <p className="bw-beat" data-reveal>
          Size charts are fiction until the fabric meets your shoulders. Virtual Wardrobe was built
          to answer the question that ruins online clothes shopping: “yes, but how will this
          actually look on me?”
        </p>
        <p className="bw-beat" data-reveal>
          Upload a photo. Choose a piece. Interactive visual overlays show how it sits. Fit
          catalog parameter profiling keeps sizing structured instead of a shrug. Wardrobe copilot
          tools help pair pieces, match accessories, and explore styling directions.
        </p>
        <div className="bw-callout" data-reveal>
          <Sparkles className="bw-icon bw-callout-icon" aria-hidden="true" />
          <div>
            <p>
              <strong>Try-on is the hook. Fit profiling is the substance.</strong> A visual overlay
              looks impressive in a demo. Structure around fit and accessories is what makes it
              useful before the return window closes.
            </p>
          </div>
        </div>
      </section>

      {/* ------------------------------ Chapter 7 ------------------------------ */}

      <section id="chapter-7" className="bw-section bw-chapter">
        <header className="bw-sec-head" data-reveal>
          <p className="bw-kicker">
            <span className="bw-chapter-no">Chapter 07</span> · What did not ship
          </p>
          <h2>The honest part of the build log.</h2>
        </header>

        <p className="bw-beat" data-reveal>
          A changelog that only lists wins is marketing wearing a hoodie. Some things did not make
          it, and the open ones are still work.
        </p>
        <ul className="bw-log" data-reveal>
          <li>
            <strong>Go route handler — closed, not merged (#10).</strong> An experimental Go health
            route lived on a branch. It never earned a place on main. Optional build commands stay
            around for local experiments, but the runtime does not depend on them.
          </li>
          <li>
            <strong>Phone-first interface — open (#21).</strong> The mobile view deserves to be the
            main experience, not a squeezed desktop layout. This needs design and is marked high
            priority.
          </li>
          <li>
            <strong>Structured IndexedDB client store — open (#17).</strong> A real browser-side
            store is still on paper: high priority, needs design, spanning app and data.
          </li>
          <li>
            <strong>Design and copy pass across the whole UI — open (#22).</strong> The docs follow
            the blackstudy rules. The rest of the interface is tracked, not quietly forgotten.
          </li>
          <li>
            <strong>Dialog, focus, and motion accessibility — open (#23).</strong> Focus traps,
            scroll lock, and reduced-motion behavior need a dedicated bug pass.
          </li>
        </ul>
        <p className="bw-beat" data-reveal>
          Open issues are not embarrassing. They are the plan in public. You can read the same list
          with labels and links in the <a href="#issue-ledger">issue ledger</a> below.
        </p>
      </section>

      {/* ------------------------------ Chapter 8 ------------------------------ */}

      <section id="chapter-8" className="bw-section bw-chapter">
        <header className="bw-sec-head" data-reveal>
          <p className="bw-kicker">
            <span className="bw-chapter-no">Chapter 08</span> · The repo learns to say no
          </p>
          <h2>No issue, no work. No labels, no merge.</h2>
        </header>

        <p className="bw-beat" data-reveal>
          Features are fun. Shipping them without breaking each other is the boring superpower.
          Issue #11 adopted the OpenMySet issue-first workflow; PR #12 brought the kit: labels,
          milestones, a pull-request template, contributor docs, and a governance gate.
        </p>
        <p className="bw-beat" data-reveal>
          Then the automation arrived. Issue #13 and PR #14 added a signed push webhook. Every push
          to a non-default branch hits <code>/api/webhooks/github</code>, verifies the HMAC
          signature, and opens a Task issue with the branch, commits, and a compare link under the{" "}
          <strong>Repository updates</strong> milestone. Issues #18 and #20 are real examples it
          created. Issue #15 was the smoke test before anyone trusted it.
        </p>
        <p className="bw-beat" data-reveal>
          Issue #16 and PR #19 added the OpenMySet upstream watcher and CodeQL. The watcher compares{" "}
          <code>.github/openset-sync.json</code> with <code>engrtarun/OpenMySet@main</code> and
          keeps one rolling issue open when upstream moves. It never pushes code by itself. A
          human still has to read, decide, and link a PR.
        </p>
        <div className="bw-grid-2" data-reveal-group>
          <div className="bw-card" data-reveal-item>
            <h4>The gate rejects a PR when...</h4>
            <ul className="bw-list" style={{ marginTop: 12, marginBottom: 0 }}>
              <li>there is no linked open issue in this repository</li>
              <li>the issue has no type or no milestone</li>
              <li>type or area labels are missing, duplicated, or oversized</li>
              <li>more than one status, priority, or severity is set</li>
              <li>the total label count goes above eight</li>
            </ul>
          </div>
          <div className="bw-card" data-reveal-item>
            <h4>The gate skips...</h4>
            <ul className="bw-list" style={{ marginTop: 12, marginBottom: 0 }}>
              <li>draft pull requests</li>
              <li>
                nothing else. Re-checks run on edits, syncs, labels, and ready-for-review events.
              </li>
            </ul>
            <p className="bw-mode-foot" style={{ marginTop: 16 }}>
              Workflow · .github/workflows/issue-label-gate.yml
            </p>
          </div>
        </div>
        <blockquote className="bw-quote" data-reveal>
          A ticket with no type, no milestone, and no area is not a plan. It is a wish.
          <cite>docs/GITHUB_ISSUES_WORKFLOW.md</cite>
        </blockquote>
      </section>

      {/* ------------------------------ Chapter 9 ------------------------------ */}

      <section id="chapter-9" className="bw-section bw-chapter">
        <header className="bw-sec-head" data-reveal>
          <p className="bw-kicker">
            <span className="bw-chapter-no">Chapter 09</span> · This page has a paper trail
          </p>
          <h2>You are reading the newest chapter as it happens.</h2>
        </header>

        <p className="bw-beat" data-reveal>
          Issue #24 is the ticket behind this page:{" "}
          <strong>“[Feature] Add docs and What&apos;s New pages with GSAP motion.”</strong> It carries{" "}
          <code>type/feature</code>, <code>area/docs</code>, <code>area/ui</code>, and{" "}
          <code>priority/high</code> under the <strong>Repository updates</strong> milestone. The
          branch was named <code>feature/24-docs-whatsnew-gsap</code>. The PR says <code>Closes #24</code>.
        </p>
        <p className="bw-beat" data-reveal>
          To design the docs, we studied two public documentation experiences and took notes like
          students. From the OpenCode docs: the mono-labelled, section-tabbed, keyboard-first
          rhythm and a footer that feels like a map. From the Next.js docs: the black canvas, tight
          heading typography, sticky sidebar and on-this-page rail, slash search, and the
          five-column footer with newsletter-style CTA. Then we built our own thing around
          BuyWise&apos;s marigold orange.
        </p>
        <div className="bw-grid-2" data-reveal-group>
          <div className="bw-card" data-reveal-item>
            <h4>What shipped in #24</h4>
            <ul className="bw-checklist" style={{ marginTop: 12, marginBottom: 0 }}>
              <li>
                <code>/docs</code> with eleven sections: modes, architecture, workflow, commands, FAQ.
              </li>
              <li>
                <code>/docs/whatsnew</code> — this build log and its issue ledger.
              </li>
              <li>Docs and What&apos;s New in the app sidebar and docs top navigation.</li>
              <li>
                Search dialog with <kbd className="bw-kbd">⌘K</kbd> / <kbd className="bw-kbd">Ctrl K</kbd>{" "}
                and <kbd className="bw-kbd">/</kbd>, arrow keys, Enter, and Esc.
              </li>
              <li>Mobile Browse drawer, sticky section tabs, and full-screen mobile search.</li>
              <li>GSAP hero entrance, scroll reveals, staggered grids, and reading progress bar.</li>
              <li>Reduced-motion support: content never depends on motion to be readable.</li>
              <li>Sitemap entries, docs-only dark theme, and no onboarding tour over the docs.</li>
            </ul>
          </div>
          <div className="bw-card" data-reveal-item>
            <h4>Copy rules we followed</h4>
            <ul className="bw-list" style={{ marginTop: 12, marginBottom: 0 }}>
              <li>Short sentences. Concrete nouns. Real issue numbers.</li>
              <li>No “revolutionize”, no “unleash”, no “game-changer”.</li>
              <li>If a sentence could sit on any startup site, it gets cut.</li>
              <li>Say what did not ship. It builds more trust than another adjective.</li>
            </ul>
            <p className="bw-mode-foot" style={{ marginTop: 16 }}>
              Motion library · gsap ^3.15.1
            </p>
          </div>
        </div>
        <p className="bw-beat" data-reveal>
          GSAP now lives in the app&apos;s dependencies, so the next motion task reuses it instead
          of adding another animation library. CI runs <code>npx tsc --noEmit</code>,{" "}
          <code>npm run build</code>, and the OpenNext build. After merge, the deploy workflow
          updates <code>buywiseai.pages.dev</code>.
        </p>
        <div className="bw-callout" data-reveal>
          <Check className="bw-icon bw-callout-icon" aria-hidden="true" />
          <div>
            <p>
              <strong>Receipts, not adjectives.</strong> Every feature listed above maps to issue
              #24, the modes page, or the files shipped in the PR. If something breaks, open an
              issue and link it back here.
            </p>
          </div>
        </div>
      </section>

      {/* ------------------------------ Chapter 10 ------------------------------ */}

      <section id="chapter-10" className="bw-section bw-chapter">
        <header className="bw-sec-head" data-reveal>
          <p className="bw-kicker">
            <span className="bw-chapter-no">Chapter 10</span> · Next entry
          </p>
          <h2>What happens next.</h2>
        </header>

        <p className="bw-beat" data-reveal>
          Three interface issues now sit at the front of the queue:{" "}
          <strong>phone-first layout (#21)</strong>, the{" "}
          <strong>blackstudy design and copy pass (#22)</strong>, and{" "}
          <strong>dialog, focus, and motion accessibility (#23)</strong>. Behind them waits the{" "}
          <strong>structured IndexedDB client store (#17)</strong>.
        </p>
        <p className="bw-beat" data-reveal>
          None of them are vague wishes. Each has a type, labels, a milestone, and a definition of
          done. When one is picked up, it gets a branch like{" "}
          <code>feature/issue-number-description</code>, commits that explain why, and a PR that
          closes the ticket.
        </p>
        <p className="bw-beat" data-reveal>
          Have a sharper idea? Open an issue. Search first, pick the type, add the labels, choose a
          milestone. If it is real, it gets a branch. That is the whole trick: small reversible
          steps, written down in public.
        </p>
        <div className="bw-cta-band" data-reveal>
          <div>
            <h3>Found something to fix?</h3>
            <p>
              Good. That is how this page exists. Open an issue with the right type and labels, or
              read the docs for the full workflow first.
            </p>
          </div>
          <div className="bw-cta-actions">
            <a
              href={NEW_ISSUE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bw-btn bw-btn-primary"
            >
              Open an issue
              <ArrowUpRight className="bw-icon bw-icon-sm" aria-hidden="true" />
            </a>
            <Link href="/docs#issue-first-workflow" className="bw-btn bw-btn-ghost">
              Read the workflow
              <ArrowRight className="bw-icon bw-icon-sm" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ------------------------------ Issue ledger ------------------------------ */}

      <section id="issue-ledger" className="bw-section">
        <header className="bw-sec-head" data-reveal>
          <p className="bw-kicker">The receipts</p>
          <h2>Issue ledger.</h2>
          <p className="bw-lead">
            Every claim above has a number. Here are the tickets as of December 28, 2026. Open
            them, read the threads, and judge the work. Green means open, violet means closed, and
            blue dashed cards are merged pull requests.
          </p>
        </header>

        <div className="bw-numbers" data-reveal-group>
          <div className="bw-number" data-reveal-item>
            <strong>6</strong>
            <span>open issues</span>
          </div>
          <div className="bw-number" data-reveal-item>
            <strong>15</strong>
            <span>closed issues</span>
          </div>
          <div className="bw-number" data-reveal-item>
            <strong>3</strong>
            <span>merged PRs shown</span>
          </div>
          <div className="bw-number" data-reveal-item>
            <strong>2</strong>
            <span>milestones</span>
          </div>
        </div>

        <h3 data-reveal>Open now</h3>
        <div className="bw-issue-grid" data-reveal-group>
          {OPEN_ISSUES.map((entry) => (
            <LedgerCard key={`${entry.kind}-${entry.n}`} entry={entry} />
          ))}
        </div>

        <h3 data-reveal>Shipped, merged, and closed</h3>
        <div className="bw-issue-grid" data-reveal-group>
          {CLOSED_ENTRIES.map((entry) => (
            <LedgerCard key={`${entry.kind}-${entry.n}`} entry={entry} />
          ))}
        </div>

        <h3 data-reveal>Earlier history</h3>
        <ul className="bw-log" data-reveal>
          {EARLY_HISTORY.map((item) => (
            <li key={item.n}>
              <a
                href={`${GITHUB_URL}/issues/${item.n}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <strong>#{item.n}</strong>
              </a>{" "}
              — {item.text}
            </li>
          ))}
        </ul>

        <div className="bw-callout" data-reveal>
          <GitPullRequest className="bw-icon bw-callout-icon" aria-hidden="true" />
          <div>
            <p>
              <strong>How to read the labels:</strong> one <code>type/*</code>, one or two{" "}
              <code>area/*</code>, one <code>status/*</code>, one priority or severity. Three to six
              labels is the target. Eight is the hard limit. Milestones are required on every
              issue.
            </p>
          </div>
        </div>
      </section>

      {/* ------------------------------ Closing ------------------------------ */}

      <section id="closing" className="bw-section">
        <header className="bw-sec-head" data-reveal>
          <p className="bw-kicker">Closing</p>
          <h2>The next entry is yours to open.</h2>
        </header>
        <p className="bw-beat" data-reveal>
          BuyWise AI gets better the same way this page did: one issue, one branch, one honest
          verification at a time. The docs explain how every mode works. The ledger shows what is
          still missing. The issue button is right there.
        </p>
        <div className="bw-hero-actions" data-reveal>
          <Link href="/docs" className="bw-btn bw-btn-primary">
            Read the docs
            <ArrowRight className="bw-icon bw-icon-sm" aria-hidden="true" />
          </Link>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bw-btn bw-btn-ghost"
          >
            View the repository
            <ArrowUpRight className="bw-icon bw-icon-sm" aria-hidden="true" />
          </a>
        </div>
        <p className="bw-mode-foot" style={{ marginTop: 22 }}>
          Last updated December 28, 2026 · Built from issue #24 · Titles, labels, and counts match
          the repository on that date.
        </p>
      </section>
    </article>
  );
}
