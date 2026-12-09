import { facts } from "@/data/portfolio";

export function About() {
  return (
    <section id="about" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <p className="text-sm text-muted">02 — About</p>
        <div className="mt-8 grid gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <h2 className="section-title">A practice between the page and the product.</h2>
            <div className="mt-8 max-w-prose space-y-5">
              <p>
                Mara Ellison is a design engineer in Lisbon. The work is the overlap most teams
                split in two: the drawing, and the code that has to keep its promises.
              </p>
              <p>
                Clients are usually publishers, small product companies, and studios that already
                care how a thing is made. Engagements are few, and they run long enough to finish.
              </p>
              <p>
                Before the studio she was at Atelier North, and before that she set type for the
                press Field & Rule — paper, sequence, and a narrow measure.
              </p>
            </div>
          </div>
          <dl className="md:col-span-4 md:col-start-9">
            {facts.map(([term, detail]) => (
              <div key={term} className="border-t border-line py-4">
                <dt className="text-sm text-muted">{term}</dt>
                <dd className="mt-1">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
        <p className="pull mt-16 max-w-3xl text-balance">
          Booking a small number of projects for 2027. Write if the work should be quiet.
        </p>
      </div>
    </section>
  );
}
