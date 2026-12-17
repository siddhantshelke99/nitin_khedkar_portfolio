import Image from "next/image";

import type { Book } from "@/data/profile";

function CoverPlaceholder({ book }: { book: Book }) {
  const isRoyal = book.theme === "royal";

  return (
    <div
      className={[
        "relative flex h-full w-full flex-col justify-between overflow-hidden p-4 pl-5",
        isRoyal ? "bg-royal-mesh text-white" : "bg-[linear-gradient(150deg,#FDF6E7_0%,#F7D89A_55%,#F5A623_100%)] text-navy",
      ].join(" ")}
      role="img"
      aria-label={`Placeholder cover for ${book.title}`}
    >
      {/* Book spine */}
      <span
        aria-hidden="true"
        className={[
          "absolute inset-y-0 left-0 w-2",
          isRoyal ? "bg-black/25" : "bg-navy/15",
        ].join(" ")}
      />
      {isRoyal ? (
        <>
          <span
            aria-hidden="true"
            className="absolute -right-10 -top-12 h-36 w-36 rounded-full border border-white/15"
          />
          <span
            aria-hidden="true"
            className="absolute -right-4 -top-6 h-24 w-24 rounded-full border border-gold/40"
          />
          <span
            aria-hidden="true"
            className="absolute -bottom-14 -left-8 h-36 w-36 rounded-full bg-white/[0.05]"
          />
        </>
      ) : (
        <>
          <span
            aria-hidden="true"
            className="absolute -right-10 -top-12 h-36 w-36 rounded-full border border-navy/15"
          />
          <span
            aria-hidden="true"
            className="absolute -bottom-16 -left-6 h-40 w-40 rounded-full bg-white/25"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-10 right-3 h-24 w-24 rounded-full border border-navy/15"
          />
        </>
      )}

      <div className="relative">
        <p
          className={[
            "text-[8.5px] font-bold uppercase tracking-[0.16em]",
            isRoyal ? "text-gold-light" : "text-navy/70",
          ].join(" ")}
        >
          Cover placeholder
        </p>
        <span
          aria-hidden="true"
          className={[
            "mt-2 block h-[2px] w-8 rounded-full",
            isRoyal ? "bg-gold" : "bg-navy",
          ].join(" ")}
        />
      </div>

      <div className="relative">
        <p
          className={[
            "font-display font-bold leading-[1.15] tracking-[-0.02em]",
            book.theme === "gold" ? "text-[2rem]" : "text-[15px]",
          ].join(" ")}
        >
          {book.title}
        </p>
        <p
          className={[
            "mt-1.5 text-[10.5px] font-semibold leading-snug",
            isRoyal ? "text-blue-100/85" : "text-navy/75",
          ].join(" ")}
        >
          {book.subtitle}
        </p>
      </div>

      <p
        className={[
          "relative text-[8.5px] font-bold uppercase tracking-[0.14em]",
          isRoyal ? "text-blue-100/75" : "text-navy/75",
        ].join(" ")}
      >
        Dr. Nitin K. Khedkar
      </p>
    </div>
  );
}

export function BookCard({ book }: { book: Book }) {
  return (
    <article className="card-surface group flex h-full flex-col gap-6 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-royal/25 hover:shadow-soft sm:flex-row sm:p-7">
      <div className="mx-auto w-[158px] shrink-0 sm:mx-0 sm:w-[164px]">
        <div className="relative aspect-[2/3] overflow-hidden rounded-l-md rounded-r-xl shadow-[14px_18px_34px_-18px_rgba(7,34,82,0.65)] ring-1 ring-black/10 transition-transform duration-500 group-hover:-rotate-1 group-hover:scale-[1.02]">
          {book.coverImage ? (
            <Image
              src={book.coverImage}
              alt={`Cover of ${book.title}: ${book.subtitle}`}
              fill
              sizes="164px"
              className="object-cover"
            />
          ) : (
            <CoverPlaceholder book={book} />
          )}
        </div>
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-gold/35 bg-gold/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-accent-text">
          {book.tag}
        </span>

        <h3 className="mt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-foreground">
          {book.title}
        </h3>
        <p className="mt-1.5 font-display text-[15px] font-semibold text-brand">
          {book.subtitle}
        </p>
        <p className="mt-3.5 text-[14.5px] leading-relaxed text-muted">{book.description}</p>

        <div className="mt-auto pt-5">
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-muted">
            <span aria-hidden="true" className="h-px w-6 bg-gold" />
            By Dr. Nitin K. Khedkar
          </span>
        </div>
      </div>
    </article>
  );
}
