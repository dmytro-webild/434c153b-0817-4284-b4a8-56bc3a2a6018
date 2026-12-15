import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { modelChapter, useModelParts, type ModelChapter } from "@/components/kit/modelPose";
import WatchProductPhoto from "@/components/kit/WatchProductPhoto";
import BlurReveal from "@/components/kit/BlurReveal";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Part = { name: string; part?: string };

const partKey = (item: Part, index: number) => item.part ?? `part-${index + 1}`;

type ProcessExplodedPartsProps = {
  items?: Part[];
  ariaLabel?: string;
  model?: ModelChapter;
  media?: "model" | "image";
  productImageSrc?: string;
  productImageAlt?: string;
  className?: string;
};

const defaultItems: Part[] = [
  { name: "01 / Wide Set Opening", part: "wide" },
  { name: "02 / Push to Condensation", part: "macro" },
  { name: "03 / 360° Stationary Orbit", part: "orbit" },
  { name: "04 / Full Set Pull Back", part: "reveal" },
  { name: "05 / Commercial Campaign", part: "campaign" },
];

type StepCardProps = {
  part: Part;
  index: number;
  progress: MotionValue<number>;
  reduce: boolean | null;
};

const StepCard = ({ part, index, progress, reduce }: StepCardProps) => {
  const opacity = useTransform(progress, [0.1 + index * 0.15, 0.2 + index * 0.15, 0.35 + index * 0.15], [0.4, 1, 0.6]);

  return (
    <div
      data-model-part={partKey(part, index)}
      style={{ translate: "var(--model-dx, 0px) 0" }}
      className="relative flex h-full min-w-0 flex-1 flex-col justify-between bg-card p-[clamp(1.25rem,2.5vw,2.25rem)]"
    >
      <div aria-hidden className="absolute left-2.5 top-2.5 size-2.5 border-l border-t border-foreground/40" />
      <div aria-hidden className="absolute right-2.5 top-2.5 size-2.5 border-r border-t border-foreground/40" />
      <div aria-hidden className="absolute bottom-2.5 left-2.5 size-2.5 border-b border-l border-foreground/40" />
      <div aria-hidden className="absolute bottom-2.5 right-2.5 size-2.5 border-b border-r border-foreground/40" />

      <div className="flex items-center justify-between font-mono text-[length:var(--text-small)] text-muted-foreground uppercase">
        <span>SHOT</span>
        <span>0{index + 1}</span>
      </div>

      <div aria-hidden className="relative my-[clamp(1.25rem,2.2vw,2rem)] -mx-[clamp(1.25rem,2.5vw,2.25rem)] flex h-2.5 items-center">
        <svg className="absolute inset-x-0 top-1/2 h-[2px] w-[calc(100%+1px)] -translate-y-1/2 overflow-visible text-foreground">
          <line
            x1="0"
            y1="1"
            x2="100%"
            y2="1"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="20 5"
            className="[animation:kit-dash-run_5s_linear_infinite] motion-reduce:[animation:none]"
          />
        </svg>
        <div className="relative ml-[clamp(1.25rem,2.5vw,2.25rem)] size-2.5 bg-accent" />
      </div>

      <motion.div style={reduce ? undefined : { opacity }}>
        <h3 className="min-w-0 text-balance font-mono text-[length:var(--text-label)] uppercase leading-[1.2] [overflow-wrap:anywhere]">
          {part.name}
        </h3>
      </motion.div>
    </div>
  );
};

export default function ProcessExplodedParts({
  items = defaultItems,
  ariaLabel = "Camera Sequence & Orbit",
  model,
  media = "model",
  productImageSrc = "https://images.pexels.com/photos/28390683/pexels-photo-28390683.jpeg?auto=compress&w=1200",
  productImageAlt = "Citrus Can 360 degree orbit sequence",
  className,
}: ProcessExplodedPartsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const live = useModelParts();
  const known = new Set(live?.map((p) => p.part));
  const matched = items.flatMap((item, index) => (known.has(partKey(item, index)) ? [{ ...item, part: partKey(item, index) }] : []));
  const shown = matched.length ? matched : items;

  if (media === "image") {
    return (
      <section aria-label={ariaLabel} className={cn("relative overflow-hidden py-[var(--section-space)] text-foreground", className)}>
        <div className="mx-auto w-[var(--container)]">
          <div className="mb-[clamp(1.5rem,3vw,3rem)] grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line lg:grid-cols-4">
            <div className="flex min-w-0 items-center justify-center bg-card p-[clamp(1.5rem,3vw,2.75rem)] lg:col-span-3">
              <BlurReveal as="h2" words="COMMERCIAL ORBIT SEQUENCE" className="text-balance text-center text-[length:min(var(--text-h1),11cqi)] uppercase leading-[var(--heading-leading)] [font-family:var(--font-heading)] [overflow-wrap:anywhere]" />
            </div>
            <div aria-hidden className="relative hidden min-h-[6rem] bg-background lg:block">
              <div className="absolute bottom-0 right-0 flex size-11 items-center justify-center border-l border-t border-line bg-card">
                <div className="flex size-4 items-center justify-center rounded-full border border-foreground/50">
                  <div className="size-1.5 rounded-full bg-foreground/60" />
                </div>
              </div>
            </div>
          </div>

          <div className="relative flex flex-col items-center gap-[clamp(2.5rem,6vw,5rem)] lg:flex-row lg:justify-center">
            <WatchProductPhoto
              imageSrc={productImageSrc}
              imageAlt={productImageAlt}
              className="aspect-[3/4] h-[clamp(20rem,100vw,28rem)] w-auto rounded-[var(--radius-image)] lg:h-[min(76svh,40rem)]"
            />
            <ol className="grid w-full max-w-md grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line">
              {items.map((part, index) => (
                <li key={partKey(part, index)} className="relative bg-card p-4 font-mono text-[length:var(--text-small)] uppercase flex items-center justify-between">
                  <span>{part.name}</span>
                  <span className="text-muted-foreground">0{index + 1}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      data-scene
      aria-label={ariaLabel}
      {...modelChapter(model)}
      className={cn("relative min-h-svh py-[var(--section-space)] text-foreground overflow-hidden", className)}
    >
      <div className="mx-auto w-[var(--container)] flex flex-col justify-between min-h-[calc(100svh-4rem)]">
        {/* Track Title */}
        <div className="mb-[clamp(1.5rem,3vw,3rem)] grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line lg:grid-cols-4">
          <div className="flex min-w-0 flex-col gap-[clamp(0.375rem,0.6vw,0.5rem)] bg-background p-[clamp(1.25rem,2.5vw,2.25rem)] lg:order-2">
            <div className="flex items-center gap-[0.6em] font-mono text-[length:var(--text-label)]">
              <div aria-hidden className="size-[0.45em] shrink-0 bg-accent" />
              <p className="uppercase leading-[1.2]">360° STATIONARY ORBIT</p>
            </div>
            <p className="pl-[calc(0.45em+0.6em)] font-mono text-[length:var(--text-small)] text-muted-foreground uppercase">
              Camera Path
            </p>
          </div>
          <div className="flex min-w-0 items-center justify-center bg-card p-[clamp(1.5rem,3vw,2.75rem)] lg:col-span-2 lg:order-1">
            <BlurReveal
              as="h2"
              words="COMMERCIAL SEQUENCE"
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

        {/* Dashed Track Track Cards Grid */}
        <ol aria-label={ariaLabel} className="grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-5 my-auto">
          {shown.map((part, index) => (
            <li key={partKey(part, index)} className="flex h-full min-w-0 flex-1">
              <StepCard part={part} index={index} progress={scrollYProgress} reduce={reduce} />
            </li>
          ))}
        </ol>
      </div>

      <style>{"@keyframes kit-dash-run{from{stroke-dashoffset:100}to{stroke-dashoffset:0}}"}</style>
    </section>
  );
}
