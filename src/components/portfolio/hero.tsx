import { ArrowDown } from "lucide-react";
import { studio } from "@/data/portfolio";

export function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-5 pt-16 pb-20 md:pt-24 md:pb-28">
      <p className="text-sm text-muted">
        {studio.location}
        <span aria-hidden="true"> · </span>
        Independent practice
      </p>
      <h1 className="display mt-6">
        <span className="block">Mara</span>
        <span className="block">Ellison</span>
      </h1>
      <div className="mt-10 grid gap-8 md:grid-cols-12 md:items-end">
        <p className="max-w-xl text-lg md:col-span-7">
          Design engineer. I shape interfaces with the restraint of a printed page — a clear
          measure, a steady grid, and nothing shouting.
        </p>
        <div className="md:col-span-4 md:col-start-9">
          <p className="text-sm text-muted">Booking a few projects for 2027.</p>
          <a href="#work" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-medium">
            View selected work
            <ArrowDown className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
