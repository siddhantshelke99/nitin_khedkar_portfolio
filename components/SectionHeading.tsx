import type { ReactNode } from "react";

import { Reveal } from "@/components/Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "default" | "light";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "default",
  className = "",
}: SectionHeadingProps) {
  const centered = align === "center";
  const light = tone === "light";

  return (
    <Reveal
      className={[
        "max-w-3xl",
        centered ? "mx-auto text-center" : "",
        className,
      ].join(" ")}
    >
      <p className={`eyebrow ${light ? "eyebrow-light" : ""} ${centered ? "justify-center" : ""}`}>
        {eyebrow}
      </p>
      <h2
        className={[
          "mt-4 text-3xl font-bold leading-[1.12] tracking-[-0.025em] sm:text-4xl lg:text-[2.75rem]",
          light ? "text-white" : "text-foreground",
        ].join(" ")}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={[
            "mt-5 text-base leading-relaxed sm:text-[1.05rem]",
            light ? "text-blue-100/85" : "text-muted",
          ].join(" ")}
        >
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
