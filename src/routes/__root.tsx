import { useEffect, useRef } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { clearGlobalScrollLock } from "../lib/scroll-lock";
import { installEngageTracking } from "../lib/analytics";
import { THEME_BOOT_SCRIPT } from "../lib/theme";
import PageGate from "../components/scene/PageGate";
import { ThemeProvider } from "../lib/theme-context";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { name: "mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-status-bar-style", content: "black-translucent" },
      { name: "apple-mobile-web-app-title", content: "Sushanth Paatnaik" },
      { name: "format-detection", content: "telephone=no" },
      { title: "Sushanth Paatnaik · Deep-Tech Founder & Industrial Futurist" },
      {
        name: "description",
        content:
          "Sushanth Paatnaik is a six-time Indian Presidential awardee. He builds graphene, nano-materials and industrial deep-tech ventures from India, for the world.",
      },
      { name: "author", content: "Sushanth Paatnaik" },
      { name: "theme-color", content: "#070708" },
      { property: "og:site_name", content: "Sushanth Paatnaik" },
      { property: "og:type", content: "website" },
      { property: "og:title", content: "Sushanth Paatnaik · Deep-Tech Founder & Industrial Futurist" },
      {
        property: "og:description",
        content:
          "Inventor, founder, and six-time Indian Presidential awardee engineering graphene, nano-materials, and industrial systems from India for the world.",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Sushanth Paatnaik · Deep-Tech Founder & Industrial Futurist" },
      {
        name: "twitter:description",
        content:
          "Graphene, nano-materials, AI and industrial commercialization. Built in India, designed for the world.",
      },
      { property: "og:image", content: "https://sushanthpaatnaik.com/social-preview.webp" },
      { name: "twitter:image", content: "https://sushanthpaatnaik.com/social-preview.webp" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      // All three icons are TRANSPARENT, so whatever surface draws them shows
      // its own ground through the mark.
      //
      // An opaque graphite ground was tried on the raster pair, on the theory
      // that preview thumbnails are JPEG and flatten alpha onto white. It does
      // stop a white tile on a dark card — and produces a black tile on a light
      // one, which is the same defect with the colours swapped. An opaque icon
      // cannot suit both themes; a transparent one at least composites against
      // whichever ground the client uses.
      //
      // If a client does flatten, the tile it paints is that client's choice,
      // not this file's. Judge any change here on a real preview card at a
      // FRESH url — cards are cached per url — and on both light and dark
      // themes, not on one.
      { rel: "icon", type: "image/png", sizes: "512x512", href: "/favicon.png" },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "apple-touch-icon", sizes: "512x512", href: "/favicon.png" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          "@id": "https://sushanthpaatnaik.com/#person",
          name: "Sushanth Paatnaik",
          // Spellings older press coverage used, so searches and citations
          // under those names resolve to the same person.
          alternateName: ["Susant Pattnaik", "Sushant Pattnaik"],
          url: "https://sushanthpaatnaik.com",
          jobTitle: "Inventor and Deep-Tech Founder",
          description:
            "Indian inventor and deep-tech founder working on graphene, nanomaterials and industrial systems. Six-time Indian Presidential awardee (2008-2013), featured in MIT Technology Review's Top 10 (2010), TED@Bangalore speaker. Founder of Monoatom Labs, Grafillium, SPI Industries, InThinks and Starunico Capital; Chief Innovation Officer at Magppie.",
          image: "https://sushanthpaatnaik.com/social-preview.webp",
          birthPlace: "Cuttack, Odisha, India",
          nationality: "Indian",
          alumniOf: [
            { "@type": "CollegeOrUniversity", name: "IISER Bhopal" },
            { "@type": "CollegeOrUniversity", name: "OCT, Bhopal" },
          ],
          award: [
            "Six Indian Presidential Awards (2008-2013)",
            "MIT Technology Review Top 10 feature (2010)",
            "Intel IRIS Best Popular Invention (2010)",
            "NASA recognition (2011)",
            "TED@Bangalore speaker (2012)",
            "MIT Fab-10 and Fab-11 awardee (2013-14)",
            "NIF-India IGNITE",
          ],
          affiliation: [
            { "@type": "Organization", name: "Monoatom Labs", url: "https://monoatomlabs.co" },
            { "@type": "Organization", name: "Grafillium", url: "https://grafillium.com" },
            { "@type": "Organization", name: "SPI Industries", url: "https://spiindustries.co" },
            { "@type": "Organization", name: "InThinks", url: "https://inthinks.com" },
            { "@type": "Organization", name: "Starunico Capital", url: "https://starunicocapital.com" },
            { "@type": "Organization", name: "Magppie", url: "https://magppie.com" },
          ],
          sameAs: [
            "https://www.linkedin.com/in/sushanthpaatnaik/",
            "https://x.com/sushantinthinks",
            "https://www.youtube.com/@Susantinventions",
            "https://www.instagram.com/sushanthpaatnaik/",
            "https://www.facebook.com/sushanthpaatnaik",
            "https://or.wikipedia.org/wiki/%E0%AC%B8%E0%AD%81%E0%AC%B6%E0%AC%BE%E0%AC%A8%E0%AD%8D%E0%AC%A4_%E0%AC%AA%E0%AC%9F%E0%AD%8D%E0%AC%9F%E0%AC%A8%E0%AC%BE%E0%AD%9F%E0%AC%95",
          ],
          knowsAbout: [
            "Graphene",
            "Nanomaterials",
            "Advanced Materials",
            "Industrial Coatings",
            "Energy Storage",
            "Water Systems",
            "Deep Technology",
            "Technology Transfer",
          ],
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        {/* Resolves Auto/Light/Dark and stamps <html data-theme> before the
            first paint. It must sit here, inline and blocking, immediately
            after the head content it edits: the server cannot know the
            visitor's preference, so it renders the dark defaults on :root,
            and anything deferred would let a light-theme visitor see a dark
            page first. `/` is decided here too, and always resolves dark. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }} />
        {/* Plausible — pageviews plus the custom events wired in lib/analytics.
            Cookieless and no personal data, so no consent banner is required.
            ~1 KB, deferred, and on its own domain, so it cannot block render;
            if it fails to load the site is unaffected.

            The stub below is Plausible's documented pattern and is genuinely
            load-bearing: `script.js` is deferred, so it defines window.plausible
            only after the document parses. Any event fired before that — and
            engage_click can fire the moment a visitor clicks the nav — would
            hit an undefined function and be lost. The stub queues them on
            window.plausible.q and the real script drains it on arrival. */}
        <script defer data-domain="sushanthpaatnaik.com" src="https://plausible.io/js/script.js" />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "window.plausible=window.plausible||function(){(window.plausible.q=window.plausible.q||[]).push(arguments)}",
          }}
        />
        {/* Without JavaScript the pages render but read as blank.
            framer-motion serialises every `initial` prop into an inline style,
            so the server HTML ships the copy already faded out — measured 21
            elements on /early-works, 92 on /innovations, 63 on /recognitions,
            26 on the homepage, all at `opacity:0`. The text is genuinely there
            in the document, which is what crawlers read, but nothing ever
            animates it back to 1 because the animation needs JS.

            This only applies when scripts do not run, so it cannot affect the
            cinematic behaviour at all. It has to be `!important` to beat an
            inline style, and the `:not` guard matters: the attribute selector
            matches substrings, so a bare `opacity:0` test would also catch
            `opacity:0.07` and `opacity:0.85` — real decorative values that
            should stay exactly as they are. Excluding `opacity:0.` leaves only
            the true zeros. The transform/filter resets clear the paired
            translateY and blur that come with the same `initial`. */}
        <noscript
          dangerouslySetInnerHTML={{
            __html: `<style>
              [style*="opacity:0"]:not([style*="opacity:0."]) {
                opacity: 1 !important;
                transform: none !important;
                filter: none !important;
              }
            </style>`,
          }}
        />
      </head>
      <body>
        {/* Skip link. The homepage puts a fixed nav and a full-screen
            cinematic stage ahead of the content in tab order; without this a
            keyboard visitor walks the entire header on every page. Visually
            hidden until focused, then it lands in the top-left corner. */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-sm focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:text-foreground focus:outline-none focus:ring-2 focus:ring-accent/70"
        >
          Skip to content
        </a>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  // On every client-side route change, drop any scroll lock an overlay on the
  // previous page may have left on <html>/<body>. The initial mount is skipped
  // so the homepage preloader's first-load lock is never cleared out from under
  // it — only genuine navigations trigger the sweep.
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    clearGlobalScrollLock();
  }, [pathname]);

  // One delegated listener for engage_click, mounted once for the whole app.
  // Seven links point at /engage across the nav and five routes, and the nav
  // builds its own from a list — wiring each would be seven edits an eighth
  // link could silently miss.
  useEffect(() => installEngageTracking(), []);

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <Outlet />
        {pathname !== "/" && <PageGate key={pathname} />}
      </ThemeProvider>
    </QueryClientProvider>
  );
}
