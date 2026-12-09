import { skillGroups } from "@/data/portfolio";

export function Skills() {
  return (
    <section id="skills" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <p className="text-sm text-muted">03 — Skills</p>
        <h2 className="section-title mt-4 max-w-xl">What the work actually uses.</h2>
        <div className="mt-12 grid gap-12 md:grid-cols-3">
          {skillGroups.map((group, index) => (
            <div key={group.title}>
              <h3 className="font-display border-b border-line pb-3 text-2xl font-medium">
                <span className="mr-3 text-sm text-muted tabular-nums">0{index + 1}</span>
                {group.title}
              </h3>
              <ul>
                {group.items.map(([name, note]) => (
                  <li key={name} className="border-b border-line py-4">
                    <p className="font-medium">{name}</p>
                    <p className="mt-1 text-sm text-muted">{note}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
