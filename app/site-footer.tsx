import Link from "next/link";
import {
  ArrowIcon,
  BrandMark,
  CheckIcon,
  ChevronIcon,
  GithubIcon,
} from "./landing-icons";

const questions = [
  {
    question: "What is Promptopia and how can it improve my AI prompts?",
    answer:
      "Promptopia is designed to turn a quick idea into a clear, detailed prompt. Add your project context, describe what you need, and refine the instructions before using them in your favorite AI tool. The examples above show how context makes an otherwise generic request more useful.",
  },
  {
    question: "Who should use Promptopia for their AI workflows?",
    answer:
      "Anyone who uses AI for work: developers building products, marketers planning campaigns, writers creating content, and teams switching between projects. You bring the idea and project knowledge; Promptopia helps you put it into words.",
  },
  {
    question: "How does Promptopia's AI prompt enhancement work?",
    answer:
      "The workflow starts with your request and workspace context. It adds relevant details such as your audience, tech stack, desired format, and constraints. You review the enhanced prompt and refine it before sending it to your AI tool.",
  },
  {
    question: "Do I need prompt engineering experience to use Promptopia?",
    answer:
      "No. Start with an everyday request such as 'Come up with some marketing ideas.' Your workspace provides the background, and simple actions help you make the prompt shorter or more detailed. Try the interactive examples above to see the approach.",
  },
  {
    question: "How will Promptopia improve my ChatGPT and AI tool results?",
    answer:
      "Specific instructions reduce the guesswork. Giving an AI your audience, goal, project details, and expected format makes it easier to get relevant answers. Results still depend on the model and the information you provide, so always review important outputs.",
  },
  {
    question: "Is Promptopia free to use with ChatGPT and other AI tools?",
    answer:
      "The plan preview includes a free tier and an optional Pro tier. Subscriptions and trials are not live yet. You can explore the open-source project through the Get Started links. Access to third-party AI tools is separate from Promptopia.",
  },
];

export function FAQ() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="section-shell section-space faq-section"
    >
      <div className="section-heading">
        <h2 id="faq-title">Frequently asked questions</h2>
        <p>
          Everything you need to know about getting more from AI with
          Promptopia.
        </p>
      </div>
      <div className="faq-list">
        {questions.map(({ question, answer }) => (
          <details className="faq-item" key={question}>
            <summary>
              {question}
              <ChevronIcon />
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function SiteFooter({
  appUrl,
  repositoryUrl,
}: {
  appUrl: string;
  repositoryUrl: string;
}) {
  return (
    <footer className="site-footer section-shell">
      <div className="footer-main">
        <div className="footer-brand">
          <Link href="/" className="brand-link" aria-label="Promptopia home">
            <BrandMark width="23" height="23" /> Promptopia
          </Link>
          <p>
            Your personal prompt engineer. Transform simple ideas into
            thoughtful AI prompts that get better results from the tools you
            already use.
          </p>
          <a className="footer-cta" href={appUrl}>
            Try Promptopia Now <ArrowIcon width="16" height="16" />
          </a>
        </div>
        <nav aria-label="Product links">
          <h2>Product</h2>
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#integrations">Integrations</a>
          <a href="#faq">Guides</a>
        </nav>
        <nav aria-label="Support links">
          <h2>Support</h2>
          <a href="#faq">Frequently asked questions</a>
          <a
            href={`${repositoryUrl}/issues`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Report an issue
          </a>
          <a href={repositoryUrl} target="_blank" rel="noopener noreferrer">
            Contribute on GitHub
          </a>
        </nav>
      </div>
      <div className="footer-values">
        <span>
          <GithubIcon width="14" height="14" /> Open-source project
        </span>
        <span>
          <CheckIcon width="14" height="14" /> Built for your workflow
        </span>
        <span>
          <BrandMark width="14" height="14" /> Your tools, better prompts
        </span>
      </div>
      <div className="footer-bottom">
        <span>&copy; 2026 Promptopia.</span>
        <a href="#main">
          Back to top{" "}
          <ArrowIcon width="13" height="13" className="-rotate-90" />
        </a>
      </div>
    </footer>
  );
}
