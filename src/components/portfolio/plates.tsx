const labels: Record<string, string> = {
  harbor: "01",
  field: "No. 07",
  atelier: "Index",
  northline: "N",
  hours: "09",
};

export function ProjectPlate({ id }: { id: string }) {
  return (
    <div className={`plate plate-${id}`} aria-hidden="true">
      {id === "atelier" ? (
        <div className="atelier-grid">
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} className={i === 5 || i === 6 ? "is-ink" : undefined} />
          ))}
        </div>
      ) : null}
      {id === "press" ? (
        <div className="press-sheets">
          <span />
          <span />
          <span>Vol. III</span>
        </div>
      ) : null}
      {labels[id] ? <span className="plate-label">{labels[id]}</span> : null}
    </div>
  );
}
