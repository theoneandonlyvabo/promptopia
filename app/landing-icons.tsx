import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function ArrowIcon(props: IconProps) {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      {...props}
    >
      <path
        d="M5 12h14m-6-6 6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ChevronIcon(props: IconProps) {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      {...props}
    >
      <path
        d="m6 9 6 6 6-6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      {...props}
    >
      <path
        d="m5 12 4 4L19 6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function GithubIcon(props: IconProps) {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      {...props}
    >
      <path d="M12 .75a11.25 11.25 0 0 0-3.558 21.923c.563.104.77-.244.77-.542 0-.267-.01-1.155-.015-2.095-3.13.68-3.79-1.327-3.79-1.327-.512-1.3-1.25-1.645-1.25-1.645-1.023-.7.078-.686.078-.686 1.13.08 1.725 1.16 1.725 1.16 1.005 1.724 2.636 1.225 3.278.937.102-.728.393-1.225.715-1.507-2.5-.284-5.127-1.25-5.127-5.565 0-1.23.44-2.234 1.16-3.022-.117-.284-.502-1.43.11-2.98 0 0 .945-.303 3.095 1.155A10.79 10.79 0 0 1 12 6.077c.956.004 1.918.13 2.817.379 2.148-1.458 3.09-1.155 3.09-1.155.615 1.55.23 2.696.113 2.98.722.788 1.158 1.792 1.158 3.022 0 4.327-2.631 5.278-5.138 5.557.404.35.766 1.04.766 2.096 0 1.514-.014 2.735-.014 3.106 0 .3.203.65.774.54A11.252 11.252 0 0 0 12 .75Z" />
    </svg>
  );
}

export function BrandMark(props: IconProps) {
  return (
    <svg
      aria-hidden="true"
      width="28"
      height="28"
      viewBox="0 0 32 32"
      fill="none"
      {...props}
    >
      <path
        d="M16 2v28M2 16h28M6.1 6.1l19.8 19.8M6.1 25.9 25.9 6.1"
        stroke="currentColor"
        strokeWidth="4"
      />
      <circle cx="16" cy="16" r="5" fill="currentColor" />
    </svg>
  );
}

export function FolderIcon(props: IconProps) {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
      {...props}
    >
      <path opacity=".5" d="M3 4h7l3 3h8v13H3z" />
      <path d="M3 9h18v11H3z" />
    </svg>
  );
}

export const providers = [
  "ChatGPT",
  "Claude",
  "Perplexity",
  "Gemini",
  "Copilot",
  "DeepSeek",
  "Grok",
  "Lovable",
  "v0",
  "Replit",
  "Cursor",
] as const;
type Provider = (typeof providers)[number];

export function ProviderIcon({ name }: { name: Provider }) {
  return (
    <svg
      aria-hidden="true"
      width="23"
      height="23"
      viewBox="0 0 24 24"
      fill="none"
      className={`provider-icon provider-${name.toLowerCase()}`}
    >
      {name === "ChatGPT" &&
        [0, 60, 120, 180, 240, 300].map((angle) => (
          <path
            key={angle}
            d="M12 4c-5-2-9 4-5 8l7 4 4-2V8l-6-4Z"
            transform={`rotate(${angle} 12 12)`}
            stroke="currentColor"
            strokeWidth="1.1"
          />
        ))}
      {name === "Claude" &&
        [0, 30, 60, 90, 120, 150].map((angle) => (
          <path
            key={angle}
            d="M12 2v20"
            transform={`rotate(${angle} 12 12)`}
            stroke="currentColor"
            strokeWidth="2"
          />
        ))}
      {name === "Perplexity" && (
        <path
          d="m5 3 14 13V7H5v9L19 3v18l-7-7-7 7V3Zm7-2v22"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      )}
      {name === "Gemini" && (
        <path
          d="M12 1C11 8 8 11 1 12c7 1 10 4 11 11 1-7 4-10 11-11C16 11 13 8 12 1Z"
          fill="currentColor"
        />
      )}
      {name === "Copilot" && (
        <>
          <path d="M9 3h8l-5 18H4L9 3Z" fill="#8a92ef" />
          <path d="M7 4h11l3 6H5l2-6Z" fill="#71cba5" />
          <path d="M19 21H8l5-18h7l-1 18Z" fill="#f1b373" />
        </>
      )}
      {name === "DeepSeek" && (
        <path
          d="M3 9c0 7 5 11 12 9l5-5 3-7-5 3c-2-5-7-5-9-2L3 5v4Zm9 0h2"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}
      {name === "Grok" && (
        <>
          <path
            d="m5 19 15-15M7 5A8 8 0 0 0 18 18"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path d="M13 3h8v8Z" fill="currentColor" />
        </>
      )}
      {name === "Lovable" && (
        <path
          d="M4 10C-1 1 10-1 12 7 15-1 26 4 21 12l-9 10-8-12Z"
          fill="currentColor"
        />
      )}
      {name === "v0" && (
        <path
          d="m2 6 6 12 6-12m2 0h6v12h-6V6Z"
          stroke="currentColor"
          strokeWidth="2"
        />
      )}
      {name === "Replit" && (
        <>
          <path
            d="M3 2h10v6H3zm10 7h8v6h-8zM3 16h10v6H3z"
            fill="currentColor"
          />
        </>
      )}
      {name === "Cursor" && (
        <path
          d="m12 1 10 6v11l-10 5-10-5V7l10-6Zm0 3v15l7-4L12 4Z"
          fill="currentColor"
          fillRule="evenodd"
        />
      )}
    </svg>
  );
}

export function ProviderRow({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={compact ? "provider-row provider-row-compact" : "provider-row"}
      aria-label="AI platforms"
    >
      {providers.map((name) => (
        <span className="provider-tile" key={name} title={name}>
          <ProviderIcon name={name} />
          <span className="sr-only">{name}</span>
        </span>
      ))}
    </div>
  );
}
