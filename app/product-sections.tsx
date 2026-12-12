import {
  ArrowIcon,
  BrandMark,
  CheckIcon,
  FolderIcon,
  ProviderIcon,
  ProviderRow,
} from "./landing-icons";
import { RefinementPreview, WorkspacePreview } from "./feature-previews";

function FeatureLink({ href }: { href: string }) {
  return (
    <a className="feature-link" href={href}>
      Try it free <ArrowIcon width="14" height="14" />
    </a>
  );
}

export function Integrations() {
  return (
    <section
      id="integrations"
      aria-labelledby="integrations-title"
      className="integrations section-shell"
    >
      <h2 id="integrations-title" className="text-sm font-normal text-muted">
        Works with your favorite AI platforms and browsers
      </h2>
      <ProviderRow />
    </section>
  );
}

export function Features({ appUrl }: { appUrl: string }) {
  return (
    <section
      id="features"
      aria-labelledby="features-title"
      className="section-shell section-space"
    >
      <div className="section-heading">
        <h2 id="features-title">Ask smarter questions, anywhere you chat</h2>
        <p>
          Stop getting generic responses from ChatGPT. Promptopia applies{" "}
          <a href="#comparison">proven prompt techniques</a> to get you
          work-ready results on the first try. No prompt engineering skills
          needed.
        </p>
      </div>
      <div className="feature-grid">
        <article className="feature">
          <div className="feature-visual">
            <div className="preview-panel context-preview">
              <div className="flex flex-wrap items-center gap-3">
                <span className="project-label">
                  <FolderIcon /> My SaaS Project
                </span>
                <span className="text-[10px] text-muted">
                  Workspace context
                </span>
              </div>
              <p className="preview-copy mt-4">
                React + TypeScript dashboard with Supabase backend. Includes
                user authentication, real-time analytics, and Stripe billing
                integration. Built for enterprise B2B SaaS customers. Optimized
                for speed and developer experience. Focus on conversion and user
                retention.
              </p>
            </div>
            <div className="context-shared">
              <span>Context shared</span>
              <div className="flex items-center gap-2">
                <ProviderIcon name="ChatGPT" />
                <ProviderIcon name="Claude" />
                <ProviderIcon name="Gemini" />
                <span className="text-[10px] text-muted">+8</span>
              </div>
            </div>
          </div>
          <h3>Set context once, use anywhere</h3>
          <p>
            Create a workspace with your project details, tech stack, and
            preferences. That context weaves into every prompt across your AI
            tools, giving you tailored results without repeating yourself.
          </p>
          <FeatureLink href={appUrl} />
        </article>

        <article className="feature">
          <div className="feature-visual">
            <div className="preview-panel quick-prompt">
              <ProviderIcon name="ChatGPT" />
              <span>Come up with some marketing ideas</span>
            </div>
            <div className="preview-panel mt-3">
              <div className="preview-eyebrow">
                Context-aware prompt <span className="status-ready">Ready</span>
              </div>
              <p className="preview-copy">
                Generate marketing ideas for a{" "}
                <mark>React + TypeScript SaaS dashboard</mark> targeting{" "}
                <mark className="highlight-purple">
                  enterprise B2B customers
                </mark>
                . Focus on channels that reach technical decision-makers.
                Consider our{" "}
                <mark className="highlight-purple">real-time analytics</mark>{" "}
                and Stripe billing as key differentiators. Prioritize content
                marketing and developer communities.
              </p>
            </div>
          </div>
          <h3>From simple to context-rich, instantly</h3>
          <p>
            Type a quick idea and watch Promptopia weave in your project
            context. Key details are highlighted so you can see exactly how your
            workspace knowledge shapes every prompt.
          </p>
          <FeatureLink href={appUrl} />
        </article>

        <article className="feature">
          <div className="feature-visual">
            <RefinementPreview />
          </div>
          <h3>Refine until it&apos;s perfect</h3>
          <p>
            Not quite right? Use quick actions to make it shorter or more
            detailed. Iterate until you get exactly what you need, then accept
            with a click.
          </p>
          <FeatureLink href={appUrl} />
        </article>

        <article className="feature">
          <div className="feature-visual">
            <WorkspacePreview />
          </div>
          <h3>Switch contexts instantly</h3>
          <p>
            Working on multiple projects? Create separate workspaces for each
            and switch between them in a click. Your prompts always have the
            right context, no matter which project you&apos;re focused on.
          </p>
          <FeatureLink href={appUrl} />
        </article>
      </div>
    </section>
  );
}

export function Comparison() {
  return (
    <section
      id="comparison"
      aria-labelledby="comparison-title"
      className="section-shell section-space"
    >
      <div className="section-heading">
        <h2 id="comparison-title">
          The difference between a basic prompt and a great prompt
        </h2>
        <p>
          Most people get generic responses because their prompts lack
          specificity. Promptopia adds context, format requirements, and clear
          instructions to get work-ready results on the first try.
        </p>
      </div>
      <div className="comparison-grid">
        <article className="comparison-panel comparison-before">
          <div className="comparison-badge">
            <ProviderIcon name="ChatGPT" />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3>Without Promptopia</h3>
            <span className="comparison-tag">Vague</span>
          </div>
          <p className="comparison-prompt">
            I need to create a <mark>blog</mark> about <mark>the latest</mark>{" "}
            SEO trends. <mark>Make it good</mark> and <mark>comprehensive</mark>
            .
          </p>
          <div className="generic-response">
            <span className="flex items-center gap-2 text-xs not-italic">
              <ProviderIcon name="ChatGPT" /> ChatGPT needs more info...
            </span>
            <p>What type of document? Blog post, report, presentation?</p>
            <p>Who is your target audience?</p>
            <p>What specific SEO topics should I cover?</p>
            <p>How long should it be?</p>
          </div>
        </article>
        <article className="comparison-panel comparison-after">
          <div className="comparison-badge">
            <BrandMark width="18" height="18" />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3>With Promptopia</h3>
            <span className="comparison-tag">
              <CheckIcon width="12" height="12" /> Optimized
            </span>
          </div>
          <div className="comparison-prompt">
            <p>
              You are an expert <mark>SEO strategist</mark> with deep knowledge
              of <mark className="highlight-purple">B2B SaaS marketing</mark>.
              Create a comprehensive trends report for our marketing team
              focused on improving organic traffic.
            </p>
            <p className="mt-4">Please include the following:</p>
            <ol className="mt-3 list-inside list-decimal space-y-2">
              <li>
                Analysis of <mark>major algorithm updates</mark> and their
                ranking impact
              </li>
              <li>
                <mark className="highlight-purple">AI content policies</mark>{" "}
                and E-E-A-T optimization strategies
              </li>
              <li>
                <mark>Core Web Vitals</mark> checklist with implementation
                priorities
              </li>
            </ol>
            <p className="mt-4">
              Format as a <mark>professional report</mark> with executive
              summary, detailed sections, and actionable recommendations. Each
              trend should include real-world examples and estimated
              implementation effort.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
