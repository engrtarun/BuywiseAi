"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Menu,
  Newspaper,
  Search,
  X,
} from "lucide-react";
import {
  DOCS_NAV,
  DOCS_TOC,
  MOBILE_TABS_DOCS,
  MOBILE_TABS_WHATSNEW,
  SEARCH_INDEX,
  WHATSNEW_NAV,
  WHATSNEW_TOC,
  type NavGroup,
  type NavLink,
  type SearchItem,
  type TocItem,
} from "./docs-nav";

const GITHUB_URL = "https://github.com/engrtarun/BuywiseAi";
const NEW_ISSUE_URL = `${GITHUB_URL}/issues/new/choose`;

const TOP_NAV = [
  { label: "Docs", href: "/docs" },
  { label: "What's New", href: "/docs/whatsnew" },
  { label: "Chat", href: "/" },
  { label: "Quick Buy", href: "/quick-buy" },
];

const FOOTER_COLUMNS: { title: string; links: NavLink[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Chat home", href: "/" },
      { label: "Quick Buy", href: "/quick-buy" },
      { label: "Virtual Wardrobe", href: "/virtual-wardrobe" },
      { label: "Log in", href: "/login" },
      { label: "Create account", href: "/signup" },
    ],
  },
  {
    title: "Docs",
    links: [
      { label: "Documentation", href: "/docs#overview" },
      { label: "What's New", href: "/docs/whatsnew" },
      { label: "Explore Mode", href: "/docs#explore-mode" },
      { label: "Deep Research", href: "/docs#deep-research" },
      { label: "Quick Food", href: "/docs#quick-food-mode" },
    ],
  },
  {
    title: "Build",
    links: [
      { label: "Architecture", href: "/docs#architecture" },
      { label: "Issue-first workflow", href: "/docs#issue-first-workflow" },
      { label: "Run it locally", href: "/docs#commands" },
      { label: "GitHub repository", href: GITHUB_URL, external: true },
      { label: "Open an issue", href: NEW_ISSUE_URL, external: true },
    ],
  },
  {
    title: "Project",
    links: [
      { label: "What's New ledger", href: "/docs/whatsnew#issue-ledger" },
      { label: "Contributing", href: `${GITHUB_URL}/blob/main/CONTRIBUTING.md`, external: true },
      { label: "Security policy", href: `${GITHUB_URL}/blob/main/SECURITY.md`, external: true },
      { label: "MIT License", href: `${GITHUB_URL}/blob/main/LICENSE`, external: true },
      { label: "Releases", href: `${GITHUB_URL}/releases`, external: true },
    ],
  },
];

function GitHubMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
    </svg>
  );
}

function isLinkActive(link: NavLink, pathname: string | null, activeForPage: string): boolean {
  if (link.external) return false;
  const [path, hash] = link.href.split("#");
  if (path !== pathname) return false;
  if (!hash) return true;
  return hash === activeForPage;
}

function NavGroups({
  groups,
  pathname,
  activeForPage,
  onNavigate,
}: {
  groups: NavGroup[];
  pathname: string | null;
  activeForPage: string;
  onNavigate?: () => void;
}) {
  return (
    <>
      {groups.map((group) => (
        <div className="bw-side-group" key={group.title}>
          <p className="bw-side-title">{group.title}</p>
          <ul className="bw-side-list">
            {group.links.map((link) => {
              const active = isLinkActive(link, pathname, activeForPage);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`bw-side-link${active ? " is-active" : ""}`}
                    aria-current={active ? (link.href.includes("#") ? "location" : "page") : undefined}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    onClick={onNavigate}
                  >
                    <span className="bw-side-link-label">{link.label}</span>
                    {link.badge ? <span className="bw-badge">{link.badge}</span> : null}
                    {link.external ? <ArrowUpRight className="bw-side-ext" aria-hidden="true" /> : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </>
  );
}

function GitHubLink({ className, label }: { className: string; label: string }) {
  return (
    <a
      className={className}
      href={GITHUB_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
    >
      <GitHubMark className="bw-icon" />
    </a>
  );
}

export default function DocsShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const isWhatsNew = (pathname ?? "").startsWith("/docs/whatsnew");
  const toc: TocItem[] = isWhatsNew ? WHATSNEW_TOC : DOCS_TOC;
  const navGroups: NavGroup[] = isWhatsNew ? WHATSNEW_NAV : DOCS_NAV;
  const mobileTabs = isWhatsNew ? MOBILE_TABS_WHATSNEW : MOBILE_TABS_DOCS;

  const rootRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const browseOverlayRef = useRef<HTMLDivElement>(null);
  const browsePanelRef = useRef<HTMLElement>(null);
  const browseButtonRef = useRef<HTMLButtonElement>(null);
  const browseCloseRef = useRef<HTMLButtonElement>(null);

  const searchBackdropRef = useRef<HTMLButtonElement>(null);
  const searchPanelRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchTriggerRef = useRef<HTMLButtonElement>(null);

  const [browseOpen, setBrowseOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const [activeId, setActiveId] = useState("");

  const defaultActiveId = toc[0]?.id ?? "";
  const activeForPage = toc.some((item) => item.id === activeId) ? activeId : defaultActiveId;

  /* Keep page chrome dark even when the chat app theme is light. */
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("bw-docs-root");
    return () => root.classList.remove("bw-docs-root");
  }, []);

  /* Close overlays when the route changes. */
  useEffect(() => {
    setBrowseOpen(false);
    setSearchOpen(false);
    setQuery("");
  }, [pathname]);

  /* TOC scroll spy. */
  useEffect(() => {
    let raf = 0;
    const ids = toc.map((item) => item.id);
    const hash = window.location.hash.replace("#", "");
    setActiveId(ids.includes(hash) ? hash : ids[0] ?? "");

    const update = () => {
      raf = 0;
      const elements = ids
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => Boolean(el));
      if (!elements.length) return;

      const offset = window.innerWidth < 1024 ? 136 : 112;
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 6;
      let current = elements[0].id;
      if (atBottom) {
        current = elements[elements.length - 1].id;
      } else {
        for (const el of elements) {
          if (el.getBoundingClientRect().top <= offset) current = el.id;
          else break;
        }
      }
      setActiveId((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("hashchange", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("hashchange", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [pathname, toc]);

  /* GSAP: hero entrance, scroll reveals, reading progress. */
  useEffect(() => {
    let cancelled = false;
    let ctx: { revert: () => void } | undefined;
    let media: { revert: () => void } | undefined;

    const run = async () => {
      try {
        const [gsapModule, scrollTriggerModule] = await Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);
        if (cancelled) return;

        const gsap = gsapModule.gsap ?? gsapModule.default;
        const ScrollTrigger = scrollTriggerModule.ScrollTrigger ?? scrollTriggerModule.default;
        gsap.registerPlugin(ScrollTrigger);
        ScrollTrigger.config({ ignoreMobileResize: true });

        ctx = gsap.context(() => {
          const mm = gsap.matchMedia();
          media = mm;
          mm.add("(prefers-reduced-motion: no-preference)", () => {
            const main = mainRef.current;
            if (!main) return;

            const heroItems = Array.from(main.querySelectorAll<HTMLElement>("[data-hero-item]"));
            if (heroItems.length) {
              gsap.from(heroItems, {
                y: 20,
                autoAlpha: 0,
                duration: 0.7,
                stagger: 0.07,
                ease: "power3.out",
                clearProps: "opacity,visibility,transform",
              });
            }

            gsap.utils.toArray<HTMLElement>("[data-reveal]", main).forEach((el) => {
              gsap.from(el, {
                y: 22,
                autoAlpha: 0,
                duration: 0.65,
                ease: "power2.out",
                clearProps: "opacity,visibility,transform",
                scrollTrigger: { trigger: el, start: "top 88%", once: true },
              });
            });

            gsap.utils.toArray<HTMLElement>("[data-reveal-group]", main).forEach((group) => {
              const items = Array.from(group.querySelectorAll<HTMLElement>("[data-reveal-item]"));
              if (!items.length) return;
              gsap.from(items, {
                y: 18,
                autoAlpha: 0,
                duration: 0.55,
                stagger: 0.07,
                ease: "power2.out",
                clearProps: "opacity,visibility,transform",
                scrollTrigger: { trigger: group, start: "top 88%", once: true },
              });
            });

            if (progressRef.current) {
              gsap.fromTo(
                progressRef.current,
                { scaleX: 0 },
                {
                  scaleX: 1,
                  ease: "none",
                  scrollTrigger: {
                    trigger: main,
                    start: "top 80px",
                    end: "bottom bottom",
                    scrub: 0.3,
                  },
                }
              );
            }
          });
        }, rootRef.current ?? document.body);

        window.requestAnimationFrame(() => ScrollTrigger.refresh());
        if (document.fonts?.ready) {
          document.fonts.ready
            .then(() => {
              if (!cancelled) ScrollTrigger.refresh();
            })
            .catch(() => {});
        }
      } catch {
        /* Motion is progressive enhancement; content stays visible without it. */
      }
    };

    void run();
    return () => {
      cancelled = true;
      media?.revert();
      ctx?.revert();
    };
  }, [pathname]);

  /* Browse drawer: scroll lock, focus, Escape, GSAP slide-in. */
  useEffect(() => {
    if (!browseOpen) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    let cancelled = false;
    let ctx: { revert: () => void } | undefined;

    const animateIn = async () => {
      try {
        const gsapModule = await import("gsap");
        if (cancelled) return;
        const gsap = gsapModule.gsap ?? gsapModule.default;
        ctx = gsap.context(() => {
          const mm = gsap.matchMedia();
          mm.add("(prefers-reduced-motion: no-preference)", () => {
            if (browseOverlayRef.current) {
              gsap.from(browseOverlayRef.current, {
                autoAlpha: 0,
                duration: 0.22,
                ease: "power1.out",
              });
            }
            if (browsePanelRef.current) {
              gsap.from(browsePanelRef.current, {
                xPercent: -102,
                duration: 0.42,
                ease: "power3.out",
              });
            }
          });
        });
      } catch {
        /* Static drawer still works. */
      }
      if (!cancelled) browseCloseRef.current?.focus();
    };
    void animateIn();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setBrowseOpen(false);
        return;
      }
      if (event.key === "Tab" && browsePanelRef.current) {
        const focusables = Array.from(
          browsePanelRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      cancelled = true;
      ctx?.revert();
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      const fallback = browseButtonRef.current ?? previouslyFocused;
      fallback?.focus?.();
    };
  }, [browseOpen]);

  /* Search dialog: scroll lock, focus, keyboard nav, GSAP entrance. */
  useEffect(() => {
    if (!searchOpen) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    let cancelled = false;
    let ctx: { revert: () => void } | undefined;

    const animateIn = async () => {
      try {
        const gsapModule = await import("gsap");
        if (cancelled) return;
        const gsap = gsapModule.gsap ?? gsapModule.default;
        ctx = gsap.context(() => {
          const mm = gsap.matchMedia();
          mm.add("(prefers-reduced-motion: no-preference)", () => {
            if (searchBackdropRef.current) {
              gsap.from(searchBackdropRef.current, {
                autoAlpha: 0,
                duration: 0.2,
                ease: "power1.out",
              });
            }
            if (searchPanelRef.current) {
              gsap.from(searchPanelRef.current, {
                y: 14,
                scale: 0.985,
                autoAlpha: 0,
                duration: 0.28,
                ease: "power3.out",
                clearProps: "opacity,visibility,transform",
              });
            }
          });
        });
      } catch {
        /* Static dialog still works. */
      }
      if (!cancelled) searchInputRef.current?.focus();
    };
    void animateIn();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setSearchOpen(false);
        setQuery("");
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      cancelled = true;
      ctx?.revert();
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      const fallback = searchTriggerRef.current ?? previouslyFocused;
      fallback?.focus?.();
    };
  }, [searchOpen]);

  /* Global shortcuts: Cmd/Ctrl+K or "/" opens search. */
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const isCombo = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";
      const target = event.target as HTMLElement | null;
      const typing =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        Boolean(target?.isContentEditable);
      const isSlash = event.key === "/" && !typing;

      if (!isCombo && !isSlash) return;
      event.preventDefault();
      setBrowseOpen(false);
      setQuery("");
      setSelected(0);
      setSearchOpen(true);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const searchGroups = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const matched: SearchItem[] = needle
      ? SEARCH_INDEX.filter((item) =>
          `${item.title} ${item.section} ${item.keywords}`.toLowerCase().includes(needle)
        )
      : SEARCH_INDEX;
    const map = new Map<string, SearchItem[]>();
    matched.forEach((item) => {
      const bucket = map.get(item.section) ?? [];
      bucket.push(item);
      map.set(item.section, bucket);
    });
    return Array.from(map.entries());
  }, [query]);

  const flatResults = useMemo(
    () => searchGroups.flatMap(([, items]) => items),
    [searchGroups]
  );
  const safeSelected = flatResults.length
    ? Math.min(selected, flatResults.length - 1)
    : 0;

  const openSearch = () => {
    setBrowseOpen(false);
    setQuery("");
    setSelected(0);
    setSearchOpen(true);
  };

  const openBrowse = () => {
    setSearchOpen(false);
    setBrowseOpen(true);
  };

  const closeSearch = () => {
    setSearchOpen(false);
    setQuery("");
  };

  const handleSearchKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (flatResults.length) {
        setSelected((safeSelected + 1) % flatResults.length);
      }
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (flatResults.length) {
        setSelected((safeSelected - 1 + flatResults.length) % flatResults.length);
      }
    } else if (event.key === "Enter") {
      const target = flatResults[safeSelected];
      if (target) {
        event.preventDefault();
        setSearchOpen(false);
        setQuery("");
        router.push(target.href);
      }
    }
  };

  return (
    <div className="bw-docs" ref={rootRef}>
      <a className="bw-skip" href="#bw-main">
        Skip to content
      </a>

      <header className="bw-header">
        <div className="bw-header-inner">
          <Link href="/" className="bw-brand" aria-label="BuyWise AI home">
            <span className="bw-brand-mark" aria-hidden="true">
              B
            </span>
            <span className="bw-brand-name">BuyWise AI</span>
            <span className="bw-brand-slash" aria-hidden="true">
              /
            </span>
            <span className="bw-brand-doc">{isWhatsNew ? "What's New" : "Docs"}</span>
          </Link>

          <nav className="bw-top-nav" aria-label="Primary">
            {TOP_NAV.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : item.href === "/docs"
                    ? pathname === "/docs"
                    : pathname?.startsWith(item.href) ?? false;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`bw-top-link${active ? " is-active" : ""}`}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="bw-header-actions">
            <button
              ref={searchTriggerRef}
              type="button"
              className="bw-search-trigger"
              onClick={openSearch}
              aria-label="Search documentation"
              aria-haspopup="dialog"
            >
              <Search className="bw-icon bw-icon-sm" aria-hidden="true" />
              <span className="bw-search-trigger-text">Search docs</span>
              <kbd className="bw-kbd">⌘K</kbd>
            </button>
            <GitHubLink className="bw-icon-btn bw-header-github" label="BuyWise AI on GitHub" />
            <button
              ref={browseButtonRef}
              type="button"
              className="bw-browse-btn"
              onClick={openBrowse}
              aria-label="Browse documentation"
              aria-haspopup="dialog"
              aria-expanded={browseOpen}
            >
              <Menu className="bw-icon bw-icon-sm" aria-hidden="true" />
              <span>Browse</span>
            </button>
          </div>
        </div>
        <div className="bw-progress" ref={progressRef} aria-hidden="true" />
      </header>

      <div className="bw-frame">
        <aside className="bw-sidebar" aria-label="Documentation navigation">
          <div className="bw-sidebar-inner">
            <NavGroups
              groups={navGroups}
              pathname={pathname}
              activeForPage={activeForPage}
            />
          </div>
        </aside>

        <div className="bw-body">
          <nav className="bw-mobile-tabs" aria-label="On this page">
            {mobileTabs.map((tab) => {
              const active = tab.id === activeForPage;
              return (
                <Link
                  key={tab.href}
                  href={tab.href}
                  className={`bw-mobile-tab${active ? " is-active" : ""}`}
                  aria-current={active ? "location" : undefined}
                >
                  {tab.label}
                </Link>
              );
            })}
          </nav>

          <div className="bw-columns">
            <main id="bw-main" ref={mainRef} className="bw-main" tabIndex={-1}>
              {children}
            </main>

            <aside className="bw-toc" aria-label="On this page">
              <div className="bw-toc-inner">
                <p className="bw-toc-title">On this page</p>
                <ul className="bw-toc-list">
                  {toc.map((item) => {
                    const active = item.id === activeForPage;
                    return (
                      <li key={item.id}>
                        <a
                          href={`${isWhatsNew ? "/docs/whatsnew" : "/docs"}#${item.id}`}
                          className={`bw-toc-link${active ? " is-active" : ""}`}
                          aria-current={active ? "location" : undefined}
                          onClick={() => setActiveId(item.id)}
                        >
                          {item.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </div>

      <footer className="bw-footer">
        <div className="bw-footer-inner">
          <div className="bw-footer-grid">
            {FOOTER_COLUMNS.map((column) => (
              <div className="bw-footer-col" key={column.title}>
                <p className="bw-footer-title">{column.title}</p>
                <ul className="bw-footer-list">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      {link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bw-footer-link"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link href={link.href} className="bw-footer-link">
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="bw-footer-cta">
              <p className="bw-footer-title">Stay in the loop</p>
              <p className="bw-footer-cta-copy">
                Every release starts as an issue and ships with evidence. Read the build log,
                or open the next chapter with us.
              </p>
              <div className="bw-footer-cta-actions">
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
          </div>

          <div className="bw-footer-bottom">
            <div className="bw-footer-brandline">
              <span className="bw-brand-mark bw-brand-mark-sm" aria-hidden="true">
                B
              </span>
              <span>© 2026 BuyWise AI · MIT License</span>
            </div>
            <div className="bw-footer-icons">
              <Link href="/" className="bw-icon-btn" aria-label="Chat home">
                <BookOpen className="bw-icon bw-icon-sm" aria-hidden="true" />
              </Link>
              <Link href="/docs/whatsnew" className="bw-icon-btn" aria-label="What's New">
                <Newspaper className="bw-icon bw-icon-sm" aria-hidden="true" />
              </Link>
              <GitHubLink className="bw-icon-btn" label="BuyWise AI on GitHub" />
            </div>
          </div>
        </div>
      </footer>

      {browseOpen ? (
        <div
          className="bw-overlay bw-browse"
          ref={browseOverlayRef}
          role="dialog"
          aria-modal="true"
          aria-label="Browse documentation"
        >
          <button
            type="button"
            className="bw-backdrop"
            aria-label="Close browse menu"
            onClick={() => setBrowseOpen(false)}
          />
          <aside className="bw-drawer" ref={browsePanelRef}>
            <div className="bw-drawer-head">
              <p className="bw-drawer-title">
                <span className="bw-brand-mark bw-brand-mark-sm" aria-hidden="true">
                  B
                </span>
                {isWhatsNew ? "What's New" : "Documentation"}
              </p>
              <button
                ref={browseCloseRef}
                type="button"
                className="bw-icon-btn"
                onClick={() => setBrowseOpen(false)}
                aria-label="Close browse menu"
              >
                <X className="bw-icon bw-icon-sm" aria-hidden="true" />
              </button>
            </div>
            <button type="button" className="bw-drawer-search" onClick={openSearch}>
              <Search className="bw-icon bw-icon-sm" aria-hidden="true" />
              <span>Search docs</span>
              <kbd className="bw-kbd">⌘K</kbd>
            </button>
            <nav className="bw-drawer-nav" aria-label="Documentation sections">
              <NavGroups
                groups={navGroups}
                pathname={pathname}
                activeForPage={activeForPage}
                onNavigate={() => setBrowseOpen(false)}
              />
            </nav>
          </aside>
        </div>
      ) : null}

      {searchOpen ? (
        <div
          className="bw-search"
          role="dialog"
          aria-modal="true"
          aria-label="Search documentation"
        >
          <button
            ref={searchBackdropRef}
            type="button"
            className="bw-search-backdrop"
            aria-label="Close search"
            onClick={closeSearch}
          />
          <div className="bw-search-panel" ref={searchPanelRef}>
            <div className="bw-search-field">
              <Search className="bw-icon bw-search-field-icon" aria-hidden="true" />
              <input
                ref={searchInputRef}
                type="search"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setSelected(0);
                }}
                onKeyDown={handleSearchKeyDown}
                placeholder="Search docs, modes, issues..."
                aria-label="Search documentation"
                role="combobox"
                aria-expanded="true"
                aria-controls="bw-search-results"
                aria-autocomplete="list"
                aria-activedescendant={
                  flatResults.length ? `bw-search-opt-${safeSelected}` : undefined
                }
                autoComplete="off"
                spellCheck={false}
              />
              <kbd className="bw-kbd bw-search-kbd">Esc</kbd>
              <button type="button" className="bw-search-cancel" onClick={closeSearch}>
                Cancel
              </button>
            </div>

            <div
              className="bw-search-results"
              id="bw-search-results"
              role="listbox"
              aria-label="Search results"
            >
              {flatResults.length === 0 ? (
                <div className="bw-search-empty">
                  <p className="bw-search-empty-title">No matches for “{query.trim()}”.</p>
                  <p>
                    Try <button type="button" onClick={() => setQuery("Quick Buy")}>Quick Buy</button>,{" "}
                    <button type="button" onClick={() => setQuery("issues")}>issues</button> or{" "}
                    <button type="button" onClick={() => setQuery("faq")}>FAQ</button>.
                  </p>
                </div>
              ) : (
                searchGroups.map(([section, items]) => (
                  <div className="bw-search-group" key={section}>
                    <p className="bw-search-group-title">{section}</p>
                    {items.map((item) => {
                      const index = flatResults.findIndex((entry) => entry.href === item.href);
                      const isSelected = index === safeSelected;
                      return (
                        <Link
                          key={item.href}
                          id={`bw-search-opt-${index}`}
                          href={item.href}
                          role="option"
                          aria-selected={isSelected}
                          className={`bw-search-item${isSelected ? " is-selected" : ""}`}
                          onMouseEnter={() => setSelected(index)}
                          onClick={() => {
                            setSearchOpen(false);
                            setQuery("");
                          }}
                        >
                          <span className="bw-search-item-title">{item.title}</span>
                          <span className="bw-search-item-section">{item.section}</span>
                        </Link>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            <div className="bw-search-foot" aria-hidden="true">
              <span>
                <kbd className="bw-kbd">↑</kbd>
                <kbd className="bw-kbd">↓</kbd> to navigate
              </span>
              <span>
                <kbd className="bw-kbd">Enter</kbd> to open
              </span>
              <span>
                <kbd className="bw-kbd">Esc</kbd> to close
              </span>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
