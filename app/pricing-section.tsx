"use client";

import { useRef, useState } from "react";
import {
  ArrowIcon,
  BrandMark,
  CheckIcon,
  GithubIcon,
  ProviderRow,
} from "./landing-icons";

const freeFeatures = [
  "5 daily prompt credits",
  "2 workspaces for context",
  "Good quality prompts",
];
const proFeatures = [
  "Unlimited prompt credits",
  "Unlimited prompt revisions",
  "Unlimited workspaces for context",
  "Best quality AI prompts",
  "Save & reuse your best prompts",
];

export function Pricing({
  appUrl,
  repositoryUrl,
}: {
  appUrl: string;
  repositoryUrl: string;
}) {
  const [annual, setAnnual] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      className="section-shell section-space"
    >
      <div className="section-heading">
        <h2 id="pricing-title">Get your AI advantage today</h2>
        <p>
          Go from basic AI conversations to professional, personalized results.
          Less time explaining yourself. More time doing your best work.
        </p>
      </div>
      <div className="billing-switch" role="group" aria-label="Billing period">
        <button aria-pressed={!annual} onClick={() => setAnnual(false)}>
          Monthly
        </button>
        <button
          aria-label="Annual"
          aria-pressed={annual}
          onClick={() => setAnnual(true)}
        >
          Annual <span>-20%</span>
        </button>
      </div>
      <div className="pricing-grid">
        <article className="price-card">
          <div className="plan-heading">
            <h3>Promptopia Free</h3>
            <p>Get started and see what better prompts can do.</p>
          </div>
          <div className="plan-price">
            <span>Free</span>
          </div>
          <p className="billing-description">No credit card required</p>
          <ul className="plan-features">
            {freeFeatures.map((feature) => (
              <li key={feature}>
                <span className="plan-check">
                  <CheckIcon width="12" height="12" />
                </span>
                {feature}
              </li>
            ))}
          </ul>
          <div className="plan-bottom">
            <ProviderRow compact />
            <a className="plan-button" href={appUrl}>
              Get Started Free <ArrowIcon width="16" height="16" />
            </a>
          </div>
        </article>
        <article className="price-card price-card-pro">
          <span className="popular-label">Most Popular</span>
          <div className="plan-heading">
            <h3>Promptopia Pro</h3>
            <p>Work faster and smarter with better prompts.</p>
          </div>
          <div className="plan-price" aria-live="polite">
            <span id="pro-price">{annual ? "$6.39" : "$7.99"}</span>
            <span className="price-period">per month</span>
          </div>
          <p id="billing-description" className="billing-description">
            {annual
              ? "$76.68 billed annually. Save 20%."
              : "Billed monthly. Cancel anytime."}
          </p>
          <ul className="plan-features">
            {proFeatures.map((feature) => (
              <li key={feature}>
                <span className="plan-check">
                  <CheckIcon width="12" height="12" />
                </span>
                {feature}
              </li>
            ))}
          </ul>
          <div className="plan-bottom">
            <ProviderRow compact />
            <button
              className="plan-button plan-button-pro"
              onClick={() => dialog.current?.showModal()}
            >
              Start Your Free Trial <ArrowIcon width="16" height="16" />
            </button>
            <p className="plan-disclaimer">
              Preview pricing. Subscriptions are not yet available.
            </p>
          </div>
        </article>
      </div>
      <div className="trust-row">
        <span>
          <CheckIcon /> No prompt engineering needed
        </span>
        <span>
          <BrandMark width="16" height="16" /> Bring your own AI
        </span>
        <a href={repositoryUrl} target="_blank" rel="noopener noreferrer">
          <GithubIcon width="16" height="16" /> Built in the open
        </a>
      </div>
      <dialog
        ref={dialog}
        className="launch-dialog"
        aria-labelledby="launch-title"
        aria-describedby="launch-description"
      >
        <div className="dialog-topline">
          <BrandMark />
          <form method="dialog">
            <button className="dialog-close" aria-label="Close plan preview">
              <svg
                aria-hidden="true"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="m6 6 12 12M6 18 18 6"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </form>
        </div>
        <h2 id="launch-title">A little more is on the way.</h2>
        <p id="launch-description">
          Promptopia Pro is a preview of what we&apos;re building. Trials and
          billing aren&apos;t connected yet, and you won&apos;t be charged.
          Follow the project for updates or help us shape what comes next.
        </p>
        <a
          className="plan-button plan-button-pro"
          href={repositoryUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Explore on GitHub <GithubIcon width="18" height="18" />
        </a>
      </dialog>
    </section>
  );
}
