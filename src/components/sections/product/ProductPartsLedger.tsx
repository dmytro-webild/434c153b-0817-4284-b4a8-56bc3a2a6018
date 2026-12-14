import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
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
  { title: "Dial", type: "Mechanism", value: "11 Gr" },
  { title: "Hands", type: "Mechanism", value: "1 Gr" },
  { title: "Crystal", type: "Mechanism", value: "12 Gr" },
  { title: "Bezel", type: "Mechanism", value: "16 Gr" },
  { title: "Lugs", type: "Mechanism", value: "18 Gr" },
  { title: "Strap", type: "Mechanism", value: "34 Gr" },
  { title: "Buckle", type: "Mechanism", value: "8 Gr" },
  { title: "Crown", type: "Mechanism", value: "3 Gr" },
  { title: "Caseback", type: "Mechanism", value: "14 Gr" },
  { title: "Movement", type: "Mechanism", value: "29 Gr" },
];

const ease: [number, number, number, number] = [0.215, 0.61, 0.355, 1];

const SlideChars = ({ text, delay, reduce }: { text: string; delay: number; reduce: boolean | null }) => (
  <div className="relative block whitespace-nowrap">
    <div className="sr-only">{text}</div>
    <div aria-hidden="true">
    {[...text].map((char, index) => (
      <div key={index} className="-mb-[var(--mask-pad-b,0px)] -mt-[var(--mask-pad-t,0.1em)] inline-block overflow-hidden pb-[var(--mask-pad-b,0px)] pt-[var(--mask-pad-t,0.1em)] align-top">
        <motion.div
          className="inline-block whitespace-pre"
          variants={{ hidden: { x: "-100%" }, shown: { x: "0%" } }}
          initial={reduce ? false : undefined}
          transition={{ duration: 1, ease, delay: delay + index * 0.04 }}
        >
          {char}
        </motion.div>
      </div>
    ))}
    </div>
  </div>
);

const ProductPartsLedger = ({
  label = "Model",
  title = "146GR",
  script,
  items = defaultItems,
  model,
  media = "model",
  productImageSrc = "https://images.pexels.com/photos/8327806/pexels-photo-8327806.jpeg?auto=compress&w=1200",
  productImageAlt = "Hands working on a brass watch movement at the bench",
  className,
}: ProductPartsLedgerProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();

  return (
    <section aria-label={`${label} ${title}`} {...modelChapter(media === "model" ? model : undefined)} className={cn("relative overflow-x-clip py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(2rem,5vw,3rem)] lg:flex-row lg:items-start lg:justify-between">
        <div className="flex flex-col">
        {script && (
          <motion.p
            initial={reduce ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: kit.slow, ease }}
            className="mb-[0.25em] text-[length:var(--text-script)] leading-[0.9] text-accent [font-family:var(--font-accent)]"
          >
            {script}
          </motion.p>
        )}
        <motion.h2
          initial={reduce ? false : "hidden"}
          whileInView="shown"
          viewport={{ once: true, amount: 0.4 }}
          className="text-[length:clamp(3rem,13.33vw,12rem)] [text-transform:var(--display-case,uppercase)] [font-weight:var(--heading-weight)] leading-[0.78] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)]"
        >
          <div className="text-foreground/20">
            <SlideChars text={label} delay={0} reduce={reduce} />
          </div>
          <SlideChars text={title} delay={0.15} reduce={reduce} />
        </motion.h2>
        </div>
        <motion.div
          initial={reduce ? false : { y: 120, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: kit.slow, ease }}
          className="flex w-full max-w-[22rem] flex-col gap-[clamp(0.875rem,1.4vw,1.25rem)] lg:w-[clamp(15rem,19.9vw,18rem)]"
        >
          {media === "model" ? (
            <div aria-hidden data-model-anchor className="aspect-[3/2] w-full" />
          ) : (
            <WatchProductPhoto imageSrc={productImageSrc} imageAlt={productImageAlt} className="aspect-[3/2] w-full rounded-none" />
          )}
        </motion.div>
      </div>
      <ul className="mt-[clamp(3rem,7vw,6.375rem)]">
        {items.map((item, index) => (
          <motion.li
            key={index}
            initial={reduce ? false : "hidden"}
            whileInView="shown"
            viewport={{ once: true, amount: 0.6 }}
            className="relative"
          >
            <motion.div
              aria-hidden
              variants={{ hidden: { scaleX: 0 }, shown: { scaleX: 1 } }}
              transition={{ duration: kit.slow, ease }}
              className="absolute inset-x-0 top-0 h-px origin-left bg-border"
            />
            <motion.div
              variants={{ hidden: { opacity: 0 }, shown: { opacity: 1 } }}
              transition={{ duration: kit.base, ease, delay: 0.15 }}
              className="mx-auto flex w-[var(--container)] items-center gap-4 py-[clamp(1.5rem,1.55vw,1.75rem)] lg:grid lg:grid-cols-10 lg:gap-x-[1.39vw]"
            >
              <h3 className="flex min-w-0 items-center gap-[3.47vw] text-[length:var(--text-h3)] leading-[1.2] [font-family:var(--font-heading)] [overflow-wrap:anywhere] lg:col-[2/6] lg:text-[length:clamp(1.25rem,1.74vw,1.5625rem)]">
                <div aria-hidden className="relative hidden size-[0.625vw] shrink-0 lg:block">
                  <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-foreground" />
                  <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-foreground" />
                </div>
                {item.title}
              </h3>
              <p aria-hidden="true" className="ml-auto whitespace-nowrap text-[length:var(--text-small)] text-foreground/20 lg:col-[6/7] lg:ml-0">{String(index + 1).padStart(2, "0")}</p>
              {item.type && <p className="whitespace-nowrap text-[length:var(--text-small)] text-foreground/20 lg:col-[7/9]">{item.type}</p>}
              {item.value && <p className="whitespace-nowrap text-right text-[length:var(--text-small)] lg:col-[9/11]">{item.value}</p>}
            </motion.div>
          </motion.li>
        ))}
      </ul>
    </section>
  );
};

export default ProductPartsLedger;
