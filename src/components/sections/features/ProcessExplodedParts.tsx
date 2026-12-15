import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { modelChapter, useModelParts, type ModelChapter } from "@/components/kit/modelPose";
import WatchProductPhoto from "@/components/kit/WatchProductPhoto";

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

const defaultItems: Part[] = [{ name: "Shell" }, { name: "Core" }, { name: "Frame" }, { name: "Drive" }, { name: "Cover" }];

type PartColumnProps = {
  part: Part;
  index: number;
  progress: MotionValue<number>;
  reduce: boolean | null;
};

const PartColumn = ({ part, index, progress, reduce }: PartColumnProps) => {
  const label = useTransform(progress, [0.38, 0.46, 0.56, 0.64], [0, 1, 1, 0]);

  return (
    <div data-model-part={partKey(part, index)} style={{ translate: "var(--model-dx, 0px) 0" }} className="relative flex h-full min-w-0 flex-1 justify-center">
      <motion.div style={reduce ? undefined : { opacity: label }} className="pointer-events-none absolute bottom-[1.875rem] left-1/2 h-[calc(35svh-1.875rem)] w-px">
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,color-mix(in_srgb,var(--foreground)_50%,transparent)_5%,var(--foreground))] opacity-20" />
        <p className="absolute bottom-0 right-[0.5rem] whitespace-nowrap text-[length:var(--text-small)] leading-none text-foreground [font-family:var(--font-heading)] [transform:scale(-1)] [writing-mode:vertical-rl]">
          {part.name}
        </p>
      </motion.div>
    </div>
  );
};

const ProcessExplodedParts = ({
  items = defaultItems,
  ariaLabel = "Parts",
  model,
  media = "model",
  productImageSrc = "https://images.pexels.com/photos/28390683/pexels-photo-28390683.jpeg?auto=compress&w=1200",
  productImageAlt = "Gears inside a watch movement",
  className,
}: ProcessExplodedPartsProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const live = useModelParts();
  const known = new Set(live?.map((p) => p.part));
  const matched = items.flatMap((item, index) => (known.has(partKey(item, index)) ? [{ ...item, part: partKey(item, index) }] : []));
  const shown = matched.length ? matched : live ?? [];

  if (media === "image") {
    return (
      <section aria-label={ariaLabel} className={cn("relative overflow-hidden py-[var(--section-space)] text-foreground", className)}>
        <div className="relative mx-auto flex w-[var(--container)] flex-col items-center gap-[clamp(2.5rem,6vw,5rem)] lg:flex-row lg:justify-center">
          <WatchProductPhoto
            imageSrc={productImageSrc}
            imageAlt={productImageAlt}
            className="aspect-[3/4] h-[clamp(20rem,100vw,28rem)] w-auto rounded-none lg:h-[min(76svh,40rem)]"
          />
          <ul aria-label={ariaLabel} className="relative w-full max-w-[20rem] lg:w-[clamp(14rem,20vw,20rem)]">
            {items.map((part, index) => (
              <li key={partKey(part, index)} className="flex items-baseline justify-between gap-4 border-t border-foreground/10 py-[clamp(0.75rem,1.1vw,1rem)] last:border-b">
                <p className="text-[length:var(--text-small)] leading-none [font-family:var(--font-heading)]">{part.name}</p>
                <p aria-hidden="true" className="text-[length:var(--text-small)] leading-none text-foreground/40">{String(index + 1).padStart(2, "0")}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  return (
    <section ref={sectionRef} data-scene aria-label={ariaLabel} {...modelChapter(model)} className={cn("relative h-svh min-h-[37.5rem] overflow-hidden text-foreground", className)}>
      <div className="absolute inset-x-0 top-1/2 h-px bg-foreground/10" />
      <ul aria-label={ariaLabel} className="absolute inset-0 mx-auto flex w-[var(--container)] gap-[clamp(0.25rem,1.2vw,1.5rem)] px-[clamp(0rem,6vw,8rem)]">
        {shown.map((part, index) => (
          <li key={partKey(part, index)} className="flex h-full min-w-0 flex-1">
            <PartColumn part={part} index={index} progress={scrollYProgress} reduce={reduce} />
          </li>
        ))}
      </ul>
    </section>
  );
};

export default ProcessExplodedParts;
