import type { CSSProperties, ElementType } from "react";

/** Stagger index consumed by the CSS reveal (`transition-delay: var(--i)`). */
export const d = (i: number) => ({ "--i": i }) as CSSProperties;

/** Heading whose words rise into place when it scrolls into view. */
export function Split({ text, as: Tag = "h2", className }: { text: string; as?: ElementType; className?: string }) {
  return (
    <Tag className={className} data-reveal aria-label={text}>
      {text.split(" ").map((word, i) => (
        <span key={i}>
          <span className="w" aria-hidden="true">
            <span style={d(i)}>{word}</span>
          </span>{" "}
        </span>
      ))}
    </Tag>
  );
}
