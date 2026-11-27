import { createElement, Fragment, type CSSProperties } from "react";

type Props = {
  text: string;
  as?: "p" | "span" | "div";
  /** ms after the sheet starts playing */
  delay?: number;
  /** ms between words */
  step?: number;
  className?: string;
};

/** Body text that inks in word by word when its sheet plays (pure CSS, see globals.css). */
export function Flow({ text, as = "p", delay = 0, step = 40, className }: Props) {
  const words = text.split(" ");
  const style = { "--d": `${delay}ms`, "--step": `${step}ms` } as CSSProperties;
  return createElement(
    as,
    { className: `flow${className ? ` ${className}` : ""}`, style },
    words.map((word, i) => (
      <Fragment key={i}>
        {i > 0 && " "}
        <span className="fw" style={{ "--i": i } as CSSProperties}>
          {word}
        </span>
      </Fragment>
    )),
  );
}
