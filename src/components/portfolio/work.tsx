import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { categories, projects, type Filter, type Project } from "@/data/portfolio";
import { cn } from "@/lib/cn";
import { ProjectPlate } from "@/components/portfolio/plates";

export function Work() {
  const [filter, setFilter] = useState<Filter>("All");
  const [active, setActive] = useState<Project | null>(null);
  const [announce, setAnnounce] = useState("");

  const visible =
    filter === "All" ? projects : projects.filter((project) => project.category === filter);

  function select(next: Filter) {
    setFilter(next);
    setActive(null);
    const count = next === "All" ? projects.length : projects.filter((project) => project.category === next).length;
    setAnnounce(`${next}. ${count} ${count === 1 ? "study" : "studies"}.`);
  }

  return (
    <section id="work" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <p className="text-sm text-muted">01 — Work</p>
        <div className="mt-4 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="section-title max-w-xl">Selected work</h2>
          <p className="max-w-sm text-sm text-muted">
            <span className="hint-fine">Hover a plate to read the line. Open it for the case.</span>
            <span className="hint-coarse">Each plate carries its line. Open it for the case.</span>
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
            {categories.map((item) => {
              const selected = filter === item;
              return (
                <button
                  key={item}
                  type="button"
                  className={cn(
                    "tap min-h-11 rounded-full border px-4 text-sm",
                    selected ? "border-ink bg-ink text-paper" : "border-line bg-transparent text-ink hover:border-ink",
                  )}
                  aria-pressed={selected}
                  onClick={() => select(item)}
                >
                  {item}
                </button>
              );
            })}
          </div>
          <p className="text-sm text-muted tabular-nums">
            {visible.length} {visible.length === 1 ? "study" : "studies"}
          </p>
        </div>
        <p className="sr-only" aria-live="polite">
          {announce}
        </p>

        <ul className="work-grid mt-12">
          {visible.map((project, index) => {
            const featured = filter === "All" && index === 0;
            return (
              <li
                key={project.id}
                className={cn("card-enter", featured && "md:col-span-2")}
                style={{ animationDelay: `calc(${index} * var(--motion-stagger))` }}
              >
                <article className={cn("work-card", featured && "plate-wide")}>
                  <div className="plate-wrap">
                    <div className="plate-art">
                      <ProjectPlate id={project.id} />
                    </div>
                  </div>
                  <div className="work-meta">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-2xl leading-tight font-medium">
                        <button
                          type="button"
                          className="work-open"
                          aria-haspopup="dialog"
                          onClick={() => setActive(project)}
                        >
                          {project.title}
                        </button>
                      </h3>
                      <p className="text-sm text-muted tabular-nums">{project.year}</p>
                    </div>
                    <p className="mt-1 text-sm text-muted">
                      {project.category}
                      <span aria-hidden="true"> · </span>
                      {project.client}
                    </p>
                  </div>
                  <p className="summary">{project.summary}</p>
                </article>
              </li>
            );
          })}
        </ul>

        {visible.length === 0 ? (
          <p className="mt-10 text-muted">Nothing in this category.</p>
        ) : null}
      </div>

      <Dialog.Root open={active !== null} onOpenChange={(open) => { if (!open) setActive(null); }}>
        {active ? (
          <Dialog.Portal>
            <Dialog.Overlay className="dialog-overlay" />
            <Dialog.Content className="dialog-panel">
              <div className="dialog-inner">
                <div className="flex items-start justify-between gap-4">
                  <p className="text-sm text-muted">
                    {active.category}
                    <span aria-hidden="true"> · </span>
                    {active.year}
                  </p>
                  <Dialog.Close className="tap min-h-11 px-2 text-sm">Close</Dialog.Close>
                </div>
                <ProjectPlate id={active.id} />
                <Dialog.Title className="font-display mt-6 text-3xl font-medium">
                  {active.title}
                </Dialog.Title>
                <Dialog.Description className="mt-4 leading-normal">
                  {active.note}
                </Dialog.Description>
                <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-line pt-6 text-sm">
                  <div>
                    <dt className="text-muted">Client</dt>
                    <dd className="mt-1">{active.client}</dd>
                  </div>
                  <div>
                    <dt className="text-muted">Role</dt>
                    <dd className="mt-1">{active.role}</dd>
                  </div>
                </dl>
                <ul className="mt-6 space-y-3 border-t border-line pt-6">
                  {active.outcomes.map((item) => (
                    <li key={item} className="flex gap-3 text-sm">
                      <span aria-hidden="true" className="mt-2 size-1 shrink-0 bg-ink" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        ) : null}
      </Dialog.Root>
    </section>
  );
}
