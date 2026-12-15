import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BlurReveal from "@/components/kit/BlurReveal";
import { modelChapter, type ModelChapter } from "@/components/kit/modelPose";
import WatchProductPhoto from "@/components/kit/WatchProductPhoto";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Part = { title: string; type?: string; value?: string };

type ProductPartsLedgerProps = {
  label?: string;
  title?: string;
  script?: string;
  items?: Part[];
  model?: ModelChapter;
  media?: "model" | "image";
  productImageSrc?: string;
  productImageAlt?: string;
  className?: string;
};

const defaultItems: Part[] = [
  { title: "Sub-millimeter Water Drops", type: "Surface Detail", value: "Ultra 8K" },
  { title: "Cobalt Plinth Reflection", type: "Set Environment", value: "Photoreal" },
  { title: "Warm Background Beam", type: "Studio Lighting", value: "Golden Ray" },
  { title: "Foreground Lemon Wedge", type: "Depth Layer", value: "Translucent" },
  { title: "Aluminum Body Clearcoat", type: "Material Finish", value: "High Specular" },
];

export default function ProductPartsLedger({
  label = "MACRO",
  title = "CONDENSATION",
  script,
  items = defaultItems,
  model,
  media = "model",
  productImageSrc = "https://images.pexels.com/photos/8327806/pexels-photo-8327806.jpeg?auto=compress&w=1200",
  productImageAlt = "Macro condensation detail on product set",
  className,
}: ProductPartsLedgerProps) {
  return (
    <section
      aria-label={`${label} ${title}`}
      {...modelChapter(media === "model" ? model : undefined)}
      className={cn("relative overflow-x-clip py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto w-[var(--container)]">
        {/* Section Header Card Block */}
        <div className="mb-[clamp(1.5rem,3vw,3rem)] grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line lg:grid-cols-4">
          <BlurReveal
            as="div"
            className="flex min-w-0 flex-col gap-[clamp(0.375rem,0.6vw,0.5rem)] bg-background p-[clamp(1.25rem,2.5vw,2.25rem)] lg:order-2"
          >
            <div className="flex items-center gap-[0.6em] text-[length:var(--text-label)] font-mono">
              <div aria-hidden className="size-[0.45em] shrink-0 bg-accent" />
              <p className="text-balance uppercase leading-[1.2]">{label}</p>
            </div>
            {script && (
              <p className="text-balance pl-[calc(0.45em+0.6em)] font-mono text-[length:var(--text-small)] leading-[1.4] text-muted-foreground">
                {script}
              </p>
            )}
          </BlurReveal>

          <div className="flex min-w-0 items-center justify-center bg-card p-[clamp(1.5rem,3vw,2.75rem)] lg:col-span-2 lg:order-1">
            <BlurReveal
              as="h2"
              words={title}
              className="text-balance text-center text-[length:min(var(--text-h1),11cqi)] uppercase leading-[var(--heading-leading)] [font-family:var(--font-heading)] [overflow-wrap:anywhere]"
            />
          </div>

          <div aria-hidden className="relative hidden min-h-[6rem] bg-background lg:order-3 lg:block">
            <div className="absolute bottom-0 right-0 flex size-11 items-center justify-center border-l border-t border-line bg-card">
              <div className="flex size-4 items-center justify-center rounded-full border border-foreground/50">
                <div className="size-1.5 rounded-full bg-foreground/60" />
              </div>
            </div>
          </div>
        </div>

        {/* 3D Model Anchor or Image Container */}
        <div className="my-[clamp(1.5rem,3vw,3rem)] flex justify-center">
          {media === "model" ? (
            <div aria-hidden data-model-anchor className="aspect-[16/9] w-full max-w-2xl" />
          ) : (
            <WatchProductPhoto
              imageSrc={productImageSrc}
              imageAlt={productImageAlt}
              className="aspect-[16/9] w-full max-w-2xl rounded-[var(--radius-image)]"
            />
          )}
        </div>

        {/* Ledger Grid Cells */}
        <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <BlurReveal
              as="li"
              key={index}
              delay={index * 0.08}
              className="relative flex min-w-0 flex-col bg-card p-[clamp(1.25rem,2.5vw,2.25rem)]"
            >
              <div aria-hidden className="absolute left-2.5 top-2.5 size-2.5 border-l border-t border-foreground/40" />
              <div aria-hidden className="absolute right-2.5 top-2.5 size-2.5 border-r border-t border-foreground/40" />
              <div aria-hidden className="absolute bottom-2.5 left-2.5 size-2.5 border-b border-l border-foreground/40" />
              <div aria-hidden className="absolute bottom-2.5 right-2.5 size-2.5 border-b border-r border-foreground/40" />

              <div className="flex items-center justify-between font-mono text-[length:var(--text-small)] text-muted-foreground uppercase">
                <span>0{index + 1} / DETAIL</span>
                {item.value && <span className="text-accent">{item.value}</span>}
              </div>

              <h3 className="mt-4 text-[length:var(--text-h3)] uppercase leading-[1.2] [font-family:var(--font-heading)] [overflow-wrap:anywhere]">
                {item.title}
              </h3>

              {item.type && (
                <p className="mt-2 font-mono text-[length:var(--text-small)] uppercase text-muted-foreground">
                  {item.type}
                </p>
              )}
            </BlurReveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
