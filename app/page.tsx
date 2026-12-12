import Link from "next/link";

const repositoryUrl = "https://github.com/theoneandonlyvabo/promptopia";
const appUrl = process.env.NEXT_PUBLIC_APP_URL || `${repositoryUrl}#readme`;
const demoVideoUrl = process.env.NEXT_PUBLIC_DEMO_VIDEO_URL;

function ArrowIcon() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .75a11.25 11.25 0 0 0-3.558 21.923c.563.104.77-.244.77-.542 0-.267-.01-1.155-.015-2.095-3.13.68-3.79-1.327-3.79-1.327-.512-1.3-1.25-1.645-1.25-1.645-1.023-.7.078-.686.078-.686 1.13.08 1.725 1.16 1.725 1.16 1.005 1.724 2.636 1.225 3.278.937.102-.728.393-1.225.715-1.507-2.5-.284-5.127-1.25-5.127-5.565 0-1.23.44-2.234 1.16-3.022-.117-.284-.502-1.43.11-2.98 0 0 .945-.303 3.095 1.155A10.79 10.79 0 0 1 12 6.077c.956.004 1.918.13 2.817.379 2.148-1.458 3.09-1.155 3.09-1.155.615 1.55.23 2.696.113 2.98.722.788 1.158 1.792 1.158 3.022 0 4.327-2.631 5.278-5.138 5.557.404.35.766 1.04.766 2.096 0 1.514-.014 2.735-.014 3.106 0 .3.203.65.774.54A11.252 11.252 0 0 0 12 .75Z" />
    </svg>
  );
}

function BrandMark() {
  return (
    <svg aria-hidden="true" width="30" height="30" viewBox="0 0 32 32" fill="none">
      <path d="M16 2v28M2 16h28M6.1 6.1l19.8 19.8M6.1 25.9 25.9 6.1" stroke="currentColor" strokeWidth="4" />
      <circle cx="16" cy="16" r="5" fill="currentColor" />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="landing relative isolate min-h-screen">
      <div className="landscape pointer-events-none absolute inset-0 -z-20" aria-hidden="true" />
      <div className="film-grain pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
      <a href="#main" className="skip-link">Skip to content</a>
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-5 py-6 sm:px-8 sm:py-7">
        <Link href="/" aria-label="Promptopia home" className="flex min-h-11 items-center gap-2.5 text-xl font-semibold tracking-tight sm:text-2xl">
          <BrandMark /> Promptopia
        </Link>
        <nav aria-label="Main navigation" className="flex items-center gap-8">
          <a href="#demo" className="quiet-link hidden min-h-11 items-center text-sm sm:inline-flex">How it works</a>
          <a href={repositoryUrl} target="_blank" rel="noopener noreferrer" className="quiet-link hidden min-h-11 items-center gap-2 text-sm md:inline-flex">
            GitHub <GithubIcon />
          </a>
          <a href={appUrl} className="nav-cta inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border px-3 text-xs font-medium sm:px-5 sm:text-sm">
            Get started <ArrowIcon />
          </a>
        </nav>
      </header>
      <main id="main" className="mx-auto w-full max-w-7xl px-5 pb-10 sm:px-8 sm:pb-12">
        <section aria-labelledby="hero-title" className="hero-copy flex flex-col items-center pt-16 text-center sm:pt-20 lg:pt-24">
          <h1 id="hero-title" className="font-display max-w-5xl text-[clamp(2.7rem,6.1vw,5.5rem)] leading-[1.06] tracking-[-0.045em] text-balance">
            The upgrade that makes{" "}
            <span className="sm:block">the AI you already use</span>{" "}
            <span className="hero-emphasis">work better.</span>
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-balance sm:max-w-xl sm:text-lg">
            Bring out the best in every conversation.
            <br className="hidden sm:block" /> Start with a better prompt.
          </p>
          <div className="mt-8 flex w-full max-w-xs flex-col items-stretch gap-3 sm:mt-9 sm:max-w-none sm:flex-row sm:items-center sm:justify-center sm:gap-4">
            <a href={appUrl} className="primary-cta inline-flex min-h-14 items-center justify-center gap-5 rounded-lg px-6 text-sm font-medium sm:text-base">
              Try Promptopia Now <ArrowIcon />
            </a>
            <a href={repositoryUrl} target="_blank" rel="noopener noreferrer" className="secondary-cta inline-flex min-h-14 items-center justify-center gap-3 rounded-lg px-6 text-sm font-medium sm:text-base">
              Contribute <GithubIcon />
            </a>
          </div>
        </section>
        <section id="demo" aria-label="Promptopia video demo" className="demo-frame mx-auto mt-14 w-full max-w-5xl scroll-mt-8 rounded-2xl p-2 sm:mt-20 sm:p-3">
          <div className="demo-screen relative flex min-h-60 w-full flex-col overflow-hidden rounded-xl sm:aspect-video">
            <div className="demo-toolbar flex items-center justify-between gap-3 border-b px-4 py-3 sm:px-5">
              <span aria-hidden="true" className="flex gap-1.5">
                <span className="window-dot" /><span className="window-dot" /><span className="window-dot" />
              </span>
              <span className="text-xs tracking-wide">promptopia</span>
              <span className="w-8" aria-hidden="true" />
            </div>
            {demoVideoUrl ? (
              <video className="min-h-0 w-full flex-1 bg-black" controls playsInline preload="metadata" aria-label="Promptopia product walkthrough">
                <source src={demoVideoUrl} />
                Your browser does not support video playback. <a href={demoVideoUrl}>Download the demo</a>.
              </video>
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-5 py-8 text-center sm:gap-5">
                <span className="demo-play mx-auto flex size-14 items-center justify-center rounded-full sm:size-16" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="m9 5 11 7-11 7V5Z" /></svg>
                </span>
                <div>
                  <h2 className="font-display text-2xl tracking-tight sm:text-4xl">A better starting point.</h2>
                  <p className="mt-2 text-xs text-muted sm:text-sm">A look inside Promptopia. Demo coming soon.</p>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
