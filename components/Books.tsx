import { BookCard } from "@/components/BookCard";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { profile } from "@/data/profile";

export function Books() {
  return (
    <section
      id="books"
      aria-labelledby="books-heading"
      className="border-y border-line bg-card-soft py-20 sm:py-24 lg:py-28"
    >
      <div className="container-page">
        <SectionHeading
          eyebrow="Books"
          title={
            <span id="books-heading">
              Ideas for the future of learning — and for{" "}
              <span className="text-brand">every learner</span>
            </span>
          }
          description="Two books: The Transdisciplinary University, on reimagining higher education for sustainable societies, and KG to PG, a lifelong learning blueprint from school to postgraduate study."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-2 lg:gap-6">
          {profile.books.map((book, index) => (
            <Reveal key={book.title} delay={index * 0.08}>
              <BookCard book={book} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
