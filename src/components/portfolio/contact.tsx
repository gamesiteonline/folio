import { useId, useState, type FormEvent } from "react";
import { z } from "zod";
import { studio } from "@/data/portfolio";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.email("Enter a valid email."),
  message: z
    .string()
    .trim()
    .min(12, "Add a little more detail.")
    .max(1500, "Try a shorter note — under 1,500 characters."),
});

type Fields = z.infer<typeof schema>;
type Errors = Partial<Record<keyof Fields, string>>;

const empty: Fields = { name: "", email: "", message: "" };

function mailHref(data: Fields) {
  const subject = `Studio inquiry from ${data.name}`;
  const body = `${data.message}\n\n— ${data.name}\n${data.email}`;
  return `mailto:${studio.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function Contact() {
  const formId = useId();
  const [values, setValues] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<Fields | null>(null);

  function update(key: keyof Fields, value: string) {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = schema.safeParse(values);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && !next[key as keyof Fields]) {
          next[key as keyof Fields] = issue.message;
        }
      }
      setErrors(next);
      const first = parsed.error.issues[0]?.path[0];
      if (typeof first === "string") {
        const node = document.getElementById(`${formId}-${first}`);
        if (node instanceof HTMLElement) node.focus();
      }
      return;
    }
    setErrors({});
    setSent(parsed.data);
  }

  return (
    <section id="contact" className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-2 md:py-24">
        <div>
          <p className="text-sm text-muted">04 — Contact</p>
          <h2 className="section-title mt-4">Write to the studio.</h2>
          <p className="mt-6 max-w-sm">
            A short note is enough: what you are making, and when you hope to start. Nothing you
            type here is stored.
          </p>
          <p className="mt-8">
            <a href={`mailto:${studio.email}`} className="text-sm underline decoration-line underline-offset-4">
              {studio.email}
            </a>
          </p>
        </div>

        {sent ? (
          <div role="status" className="border-t border-line pt-6">
            <h3 className="font-display text-2xl font-medium">Your note is ready.</h3>
            <p className="mt-3 text-sm text-muted">
              This page does not keep a copy. Open your mail app to send it to the studio.
            </p>
            <blockquote className="mt-6 border-l border-line pl-4 text-sm">
              <p>{sent.message}</p>
              <footer className="mt-3 text-muted">
                {sent.name}
                <span aria-hidden="true"> · </span>
                {sent.email}
              </footer>
            </blockquote>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={mailHref(sent)}
                className="tap inline-flex min-h-11 items-center bg-ink px-5 text-sm text-paper"
              >
                Open mail
              </a>
              <button
                type="button"
                className="tap min-h-11 border border-line px-5 text-sm"
                onClick={() => setSent(null)}
              >
                Edit note
              </button>
            </div>
          </div>
        ) : (
          <form className="grid gap-6" onSubmit={onSubmit} noValidate>
            <div className="grid gap-6 sm:grid-cols-2">
              <Field
                id={`${formId}-name`}
                label="Name"
                value={values.name}
                error={errors.name}
                autoComplete="name"
                onChange={(value) => update("name", value)}
              />
              <Field
                id={`${formId}-email`}
                label="Email"
                type="email"
                value={values.email}
                error={errors.email}
                autoComplete="email"
                onChange={(value) => update("email", value)}
              />
            </div>
            <Field
              id={`${formId}-message`}
              label="Note"
              value={values.message}
              error={errors.message}
              multiline
              onChange={(value) => update("message", value)}
            />
            <button type="submit" className="tap min-h-11 bg-ink px-6 text-sm font-medium text-paper">
              Prepare note
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  value,
  error,
  onChange,
  type = "text",
  autoComplete,
  multiline = false,
}: {
  id: string;
  label: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  type?: string;
  autoComplete?: string;
  multiline?: boolean;
}) {
  const errorId = `${id}-error`;
  const shared = {
    id,
    value,
    name: id,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
    onChange: (event: { target: { value: string } }) => onChange(event.target.value),
  };

  return (
    <label className="field" htmlFor={id}>
      <span className="field-label">{label}</span>
      {multiline ? (
        <textarea {...shared} rows={5} />
      ) : (
        <input {...shared} type={type} autoComplete={autoComplete} />
      )}
      {error ? (
        <span id={errorId} className="text-sm">
          {error}
        </span>
      ) : null}
    </label>
  );
}
