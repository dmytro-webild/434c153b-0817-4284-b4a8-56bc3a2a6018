import { ArrowRight } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BlurReveal from "@/components/kit/BlurReveal";
import { useSiteForm } from "@/components/kit/submitForm";
import { modelChapter, type ModelChapter } from "@/components/kit/modelPose";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Detail = { label: string; value: string; href?: string };

type ContactAnchorDetailsProps = {
  title?: string;
  script?: string;
  details?: Detail[];
  nameLabel?: string;
  emailLabel?: string;
  messageLabel?: string;
  submitText?: string;
  successText?: string;
  sendingText?: string;
  errorText?: string;
  onSubmit?: (data: { name: string; email: string; message: string }) => void;
  model?: ModelChapter;
  media?: "model" | "image";
  ariaLabel?: string;
  className?: string;
};

const defaultDetails: Detail[] = [
  { label: "Inquiry Inbox", value: "hello@creative.digimade.tech", href: "mailto:hello@creative.digimade.tech" },
  { label: "Turnaround", value: "24h cinematic concept delivery" },
];

export default function ContactAnchorDetails({
  title = "Get My Commercial Ideas",
  script,
  details = defaultDetails,
  nameLabel = "Your Name",
  emailLabel = "Business Email",
  messageLabel = "Project Vision & Details",
  submitText = "Inquire Now",
  successText = "Thank you. Our creative team will review your request within 24 hours.",
  sendingText = "Preparing brief...",
  errorText = "Submission failed. Please try again.",
  onSubmit,
  model,
  media = "image",
  ariaLabel,
  className,
}: ContactAnchorDetailsProps) {
  const form = useSiteForm((fields) =>
    onSubmit?.({
      name: fields.name ?? "",
      email: fields.email ?? "",
      message: fields.message ?? "",
    })
  );

  return (
    <section
      aria-label={ariaLabel ?? title}
      {...modelChapter(media === "model" ? model : undefined)}
      className={cn("relative py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto w-[var(--container)]">
        {/* Header Grid Block */}
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line lg:grid-cols-4">
          <div className="flex items-center justify-center bg-card p-[clamp(1.5rem,3vw,2.75rem)] lg:col-span-3">
            <BlurReveal
              as="h2"
              words={title}
              className="text-balance text-center text-[length:min(var(--text-h1),11cqi)] uppercase leading-[var(--heading-leading)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
            />
          </div>
          <div className="relative hidden min-h-[8rem] bg-background lg:block">
            <div
              aria-hidden
              className="absolute right-0 top-0 flex size-11 items-center justify-center border-b border-l border-line bg-card"
            >
              <div className="flex size-4 items-center justify-center rounded-full border border-foreground/50">
                <div className="size-1.5 rounded-full bg-foreground/60" />
              </div>
            </div>
            <div aria-hidden className="absolute bottom-[0.625rem] left-[0.625rem] size-2.5 border-b border-l border-foreground/40" />
            <div aria-hidden className="absolute bottom-[0.625rem] right-[0.625rem] size-2.5 border-b border-r border-foreground/40" />
          </div>
        </div>

        {/* Outline Form Grid */}
        <BlurReveal
          as="form"
          onSubmit={form.onSubmit}
          className="mt-[clamp(1.5rem,3vw,3rem)] grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line lg:grid-cols-4"
        >
          {form.honeypot}

          {/* Name Field */}
          <label className="flex flex-col gap-[0.75rem] bg-card p-[clamp(1.25rem,2vw,1.75rem)] lg:col-start-1 lg:row-start-1">
            <div className="font-mono text-[length:var(--text-small)] uppercase leading-none text-muted-foreground">
              <span aria-hidden="true" className="inline">01 /</span>{" "}
              <span className="inline">{nameLabel}</span>
            </div>
            <input
              type="text"
              name="name"
              autoComplete="name"
              required
              className="h-11 w-full border-b border-line bg-transparent text-[length:var(--text-body)] outline-none transition-colors duration-[var(--dur-fast)] focus:border-accent"
            />
          </label>

          {/* Email Field */}
          <label className="flex flex-col gap-[0.75rem] bg-card p-[clamp(1.25rem,2vw,1.75rem)] lg:col-start-2 lg:row-start-1">
            <div className="font-mono text-[length:var(--text-small)] uppercase leading-none text-muted-foreground">
              <span aria-hidden="true" className="inline">02 /</span>{" "}
              <span className="inline">{emailLabel}</span>
            </div>
            <input
              type="email"
              name="email"
              autoComplete="email"
              required
              className="h-11 w-full border-b border-line bg-transparent text-[length:var(--text-body)] outline-none transition-colors duration-[var(--dur-fast)] focus:border-accent"
            />
          </label>

          {/* Message Field */}
          <label className="flex flex-col gap-[0.75rem] bg-card p-[clamp(1.25rem,2vw,1.75rem)] lg:col-span-2 lg:col-start-1 lg:row-start-2">
            <div className="font-mono text-[length:var(--text-small)] uppercase leading-none text-muted-foreground">
              <span aria-hidden="true" className="inline">03 /</span>{" "}
              <span className="inline">{messageLabel}</span>
            </div>
            <textarea
              name="message"
              rows={4}
              required
              className="min-h-[8rem] w-full flex-1 resize-none border-b border-line bg-transparent py-[0.5rem] text-[length:var(--text-body)] leading-[1.5] outline-none transition-colors duration-[var(--dur-fast)] focus:border-accent"
            />
          </label>

          {/* Details Column */}
          <div className="relative flex flex-col justify-between bg-card p-[clamp(1.5rem,2.5vw,2.25rem)] lg:col-span-2 lg:col-start-3 lg:row-span-2 lg:row-start-1">
            <div aria-hidden className="absolute left-[0.625rem] top-[0.625rem] size-2.5 border-l border-t border-accent" />
            <div aria-hidden className="absolute bottom-[0.625rem] left-[0.625rem] size-2.5 border-b border-l border-accent" />
            <div aria-hidden className="absolute bottom-[0.625rem] right-[0.625rem] size-2.5 border-b border-r border-accent" />

            <div className="flex flex-col gap-6">
              <p className="font-mono text-[length:var(--text-label)] uppercase text-accent">Studio Contact & Turnaround</p>
              <dl className="flex flex-col gap-4">
                {details.map((item, index) => (
                  <div key={index} className="flex flex-col gap-1 border-b border-line pb-3">
                    <dt className="font-mono text-[length:var(--text-small)] uppercase text-muted-foreground">{item.label}</dt>
                    <dd className="text-[length:var(--text-body)]">
                      {item.href ? (
                        <a href={item.href} className="underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground">
                          {item.value}
                        </a>
                      ) : (
                        item.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Submit Action Row */}
          <div className="flex flex-col-reverse items-stretch gap-[1rem] bg-card p-[clamp(1.25rem,2vw,1.75rem)] lg:col-span-4 lg:row-start-3 lg:flex-row lg:items-center lg:justify-between">
            {script && <p className="font-mono text-[length:var(--text-small)] uppercase text-muted-foreground">{script}</p>}
            {form.sent ? (
              <p role="status" className="font-mono text-[length:var(--text-small)] uppercase text-accent">
                {successText}
              </p>
            ) : (
              <button
                type="submit"
                disabled={form.sending}
                aria-live="polite"
                className="btn-primary group shrink-0 w-full lg:w-auto"
              >
                <p className="btn-label">
                  {form.sending ? sendingText : form.failed ? errorText : submitText}
                </p>
                <ArrowRight
                  aria-hidden
                  className="size-[1.125rem] shrink-0 transition-transform duration-[var(--dur-fast)] group-hover:translate-x-[0.2rem]"
                  strokeWidth={2}
                />
              </button>
            )}
          </div>
        </BlurReveal>
      </div>
    </section>
  );
}
