import { ArrowRight, Check } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BlurReveal from "@/components/kit/BlurReveal";
import { modelChapter, type ModelChapter } from "@/components/kit/modelPose";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Plan = {
  name: string;
  price: string;
  period?: string;
  description?: string;
  features?: string[];
  button?: { text: string; href: string };
};

type PricingAxisColumnsProps = {
  counter?: string;
  title?: string;
  script?: string;
  ghost?: string;
  description?: string;
  items?: Plan[];
  model?: ModelChapter;
  media?: "model" | "image";
  ariaLabel?: string;
  className?: string;
};

const defaultItems: Plan[] = [
  {
    name: "Essential",
    price: "Custom",
    features: ["15s & 30s Product Spot", "3D Set & Lighting Design", "4K Master Renders"],
    button: { text: "Get Started", href: "#contact" },
  },
  {
    name: "Cinematic",
    price: "Custom",
    features: [
      "60s Continuous Orbit Spot",
      "Macro Condensation Pass",
      "Bespoke Sound Mix",
      "24h Concept Delivery",
    ],
    button: { text: "Select Tier", href: "#contact" },
  },
  {
    name: "Director",
    price: "Custom",
    features: ["Full Commercial Campaign", "16:9 & 9:16 Social Cuts", "Original 3D Set Assets"],
    button: { text: "Contact Studio", href: "#contact" },
  },
];

export default function PricingAxisColumns({
  counter = "03 options",
  title = "Production Tiers",
  script,
  description = "Select a tailored commercial production package to elevate your product with original scroll-directed 3D sets.",
  items = defaultItems,
  model,
  media = "model",
  ariaLabel,
  className,
}: PricingAxisColumnsProps) {
  return (
    <section
      aria-label={ariaLabel ?? title ?? "Production Tiers"}
      {...modelChapter(media === "model" ? model : undefined)}
      className={cn("relative py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto w-[var(--container)]">
        {/* Section Header Grid Box */}
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line lg:grid-cols-4">
          <BlurReveal
            as="div"
            className="flex flex-col gap-[0.5rem] bg-background p-[clamp(1.25rem,2vw,1.75rem)] lg:order-2"
          >
            <div className="flex items-center gap-[0.6em] font-mono text-[length:var(--text-label)]">
              <div aria-hidden className="size-[0.45em] shrink-0 bg-accent" />
              <p className="uppercase leading-[1.15]">{counter}</p>
            </div>
            {script && (
              <p className="pl-[1.05em] font-mono text-[length:var(--text-small)] uppercase text-muted-foreground">
                {script}
              </p>
            )}
            {description && (
              <p className="mt-1 font-mono text-[length:var(--text-small)] text-muted-foreground leading-[1.4]">
                {description}
              </p>
            )}
          </BlurReveal>

          <div className="flex items-center justify-center bg-card p-[clamp(1.5rem,3vw,2.75rem)] lg:col-span-2 lg:order-1">
            <BlurReveal
              as="h2"
              words={title}
              className="text-balance text-center text-[length:min(var(--text-h1),11cqi)] uppercase leading-[var(--heading-leading)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
            />
          </div>

          <div className="relative hidden min-h-[8rem] bg-background lg:order-3 lg:block">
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

        {/* Pricing Tiers Grid Cards */}
        <ul className="mt-[clamp(1.5rem,3vw,3rem)] grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {items.map((plan, index) => (
            <BlurReveal
              as="li"
              delay={index * 0.1}
              key={`${plan.name}-${index}`}
              className="flex min-w-0 flex-col gap-px bg-line"
            >
              <div className="relative flex flex-col items-center bg-card px-[clamp(1.25rem,2.5vw,2.25rem)] pb-[clamp(1.5rem,2.5vw,2.25rem)] pt-[clamp(2.5rem,4vw,3.5rem)] text-center">
                <p className="absolute left-0 top-0 whitespace-nowrap border-b border-r border-line bg-background px-[0.625rem] py-[0.35rem] font-mono text-[length:var(--text-small)] uppercase leading-none">
                  0{index + 1} / TIER
                </p>
                <div aria-hidden className="absolute right-[0.625rem] top-[0.625rem] size-2.5 border-r border-t border-foreground/40" />

                <p className="font-mono text-[length:var(--text-label)] uppercase leading-[1.15] [overflow-wrap:anywhere]">
                  {plan.name}
                </p>
                <div className="mt-[clamp(0.75rem,1.2vw,1.125rem)] flex flex-wrap items-baseline justify-center gap-x-[0.5rem] gap-y-[0.25rem]">
                  <p className="whitespace-nowrap text-[length:var(--text-h1)] leading-[var(--heading-leading)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]">
                    {plan.price}
                  </p>
                  {plan.period && (
                    <p className="whitespace-nowrap font-mono text-[length:var(--text-small)] text-muted-foreground">
                      {plan.period}
                    </p>
                  )}
                </div>
              </div>

              <ul className="flex flex-1 flex-col bg-card px-[clamp(0.875rem,1.4vw,1.25rem)] py-[clamp(0.25rem,0.6vw,0.5rem)]">
                {(plan.features ?? []).map((feature, featureIndex) => (
                  <li
                    key={`${feature}-${featureIndex}`}
                    className={cn(
                      "flex items-center gap-[0.75rem] py-[clamp(0.625rem,1vw,0.875rem)]",
                      featureIndex > 0 && "border-t border-line"
                    )}
                  >
                    <Check aria-hidden className="size-[1rem] shrink-0 text-accent" strokeWidth={2.75} />
                    <p className="min-w-0 text-[length:var(--text-body)] leading-[1.35] [overflow-wrap:anywhere]">
                      {feature}
                    </p>
                  </li>
                ))}
              </ul>

              {plan.button && (
                <div className="bg-card p-[clamp(0.875rem,1.4vw,1.25rem)]">
                  <a href={plan.button.href} className="btn-primary group w-full justify-between">
                    <p className="btn-label">{plan.button.text}</p>
                    <ArrowRight
                      aria-hidden
                      className="size-[1.125rem] shrink-0 transition-transform duration-[var(--dur-fast)] group-hover:translate-x-[0.2rem]"
                      strokeWidth={2}
                    />
                  </a>
                </div>
              )}
            </BlurReveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
