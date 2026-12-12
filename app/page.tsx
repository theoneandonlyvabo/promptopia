import {
  ArrowIcon,
  BrandMark,
  GithubIcon,
  ProviderIcon,
} from "./landing-icons";
import { Comparison, Features, Integrations } from "./product-sections";
import { Pricing } from "./pricing-section";
import { FAQ, SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

const repositoryUrl = "https://github.com/theoneandonlyvabo/promptopia";
const appUrl = process.env.NEXT_PUBLIC_APP_URL || `${repositoryUrl}#readme`;
const demoVideoUrl = process.env.NEXT_PUBLIC_DEMO_VIDEO_URL;

export default function Home() {
  return (
    <>
      <a href="#hero-title" className="skip-link">
        Skip to content
      </a>
      <main id="main">
        <div className="hero-stage relative isolate">
          <div
            className="landscape pointer-events-none absolute inset-0 -z-20"
            aria-hidden="true"
          />
          <div
            className="film-grain pointer-events-none absolute inset-0 -z-10"
            aria-hidden="true"
          />
          <SiteHeader appUrl={appUrl} repositoryUrl={repositoryUrl} />
          <div className="section-shell">
            <section
              aria-labelledby="hero-title"
              className="hero-copy flex flex-col items-center text-center"
            >
              <h1
                id="hero-title"
                tabIndex={-1}
                className="font-display max-w-5xl text-[clamp(2.6rem,5.3vw,4.75rem)] leading-[1.07] tracking-[-0.04em] text-balance"
              >
                The upgrade that makes{" "}
                <span className="sm:block">the AI you already use</span>{" "}
                <span className="hero-emphasis">work better.</span>
              </h1>
              <p className="hero-description">
                Promptopia works inside{" "}
                <span className="inline-provider">
                  <ProviderIcon name="ChatGPT" /> ChatGPT
                </span>{" "}
                and weaves your context into every prompt, so AI finally
                understands what you&apos;re working on.
              </p>
              <div className="mt-8 flex w-full max-w-xs flex-col items-stretch gap-3 sm:mt-9 sm:max-w-none sm:flex-row sm:items-center sm:justify-center sm:gap-4">
                <a
                  href={appUrl}
                  className="primary-cta inline-flex min-h-14 items-center justify-center gap-5 rounded-lg px-6 text-sm font-medium sm:text-base"
                >
                  Try Promptopia Now <ArrowIcon />
                </a>
                <a
                  href={repositoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="secondary-cta inline-flex min-h-14 items-center justify-center gap-3 rounded-lg px-6 text-sm font-medium sm:text-base"
                >
                  Contribute <GithubIcon />
                </a>
              </div>
              <div className="hero-footnote">
                <span className="availability-dot" /> Your favorite AI. Your
                context. Better answers.
              </div>
            </section>
            <section
              id="demo"
              aria-label="Promptopia video demo"
              className="demo-frame mx-auto mt-12 w-full max-w-4xl scroll-mt-8 rounded-2xl p-2 sm:mt-14 sm:p-3"
            >
              <div className="demo-screen relative flex min-h-60 w-full flex-col overflow-hidden rounded-xl sm:aspect-video">
                <div className="demo-toolbar flex items-center justify-between gap-3 border-b px-4 py-3 sm:px-5">
                  <span aria-hidden="true" className="flex gap-1.5">
                    <span className="window-dot" />
                    <span className="window-dot" />
                    <span className="window-dot" />
                  </span>
                  <span className="text-xs tracking-wide">promptopia</span>
                  <span className="w-8" aria-hidden="true" />
                </div>
                {demoVideoUrl ? (
                  <video
                    className="min-h-0 w-full flex-1 bg-black"
                    controls
                    playsInline
                    preload="metadata"
                    aria-label="Promptopia product walkthrough"
                  >
                    <source src={demoVideoUrl} />
                    Your browser does not support video playback.{" "}
                    <a href={demoVideoUrl}>Download the demo</a>.
                  </video>
                ) : (
                  <div className="flex flex-1 flex-col items-center justify-center gap-4 px-5 py-8 text-center sm:gap-5">
                    <span
                      className="demo-play mx-auto flex size-14 items-center justify-center rounded-full sm:size-16"
                      aria-hidden="true"
                    >
                      <BrandMark width="26" height="26" />
                    </span>
                    <div>
                      <h2 className="font-display text-2xl tracking-tight sm:text-4xl">
                        A better starting point.
                      </h2>
                      <p className="mt-2 text-xs text-muted sm:text-sm">
                        A look inside Promptopia. Demo coming soon.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </section>
          </div>
        </div>
        <Integrations />
        <Features appUrl={appUrl} />
        <Comparison />
        <Pricing appUrl={appUrl} repositoryUrl={repositoryUrl} />
        <FAQ />
      </main>
      <SiteFooter appUrl={appUrl} repositoryUrl={repositoryUrl} />
    </>
  );
}
