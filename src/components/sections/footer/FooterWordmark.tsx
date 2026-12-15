import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BlurReveal from "@/components/kit/BlurReveal";
import { modelChapter, type ModelChapter } from "@/components/kit/modelPose";
import { useFitWidth } from "@/components/kit/useFitWidth";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FooterLink = { text: string; href: string };
type FooterColumn = { title: string; links: FooterLink[] };

type FooterWordmarkProps = {
  title?: string;
  columns?: FooterColumn[];
  bottomLinks?: FooterLink[];
  model?: ModelChapter;
  media?: "model" | "image";
  fit?: boolean;
  className?: string;
};

const defaultColumns: FooterColumn[] = [
  {
    title: "Production",
    links: [
      { text: "Selected Works", href: "#social" },
      { text: "Visual Worlds", href: "#parts" },
      { text: "Production Journey", href: "#process" },
    ],
  },
  {
    title: "Studio",
    links: [
      { text: "Commercial Rates", href: "#pricing" },
      { text: "Submit Inquiry", href: "#contact" },
    ],
  },
  {
    title: "Connect",
    links: [
      { text: "hello@creative.digimade.tech", href: "mailto:hello@creative.digimade.tech" },
      { text: "Instagram", href: "#" },
      { text: "LinkedIn", href: "#" },
    ],
  },
];

const defaultBottomLinks: FooterLink[] = [
  { text: "© 2026 DigiMade Creative", href: "#hero" },
  { text: "Privacy Policy", href: "#" },
  { text: "Terms of Service", href: "#" },
];

export default function FooterWordmark({
  title = "DIGIMADE CREATIVE",
  columns = defaultColumns,
  bottomLinks = defaultBottomLinks,
  model,
  media = "image",
  fit = false,
  className,
}: FooterWordmarkProps) {
  const reduce = useReducedMotion();
  const markRef = useRef<HTMLHeadingElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);

  useFitWidth(markRef, wordRef, title, fit);

  useEffect(() => {
    const mark = markRef.current;
    const word = wordRef.current;
    if (!mark || !word) return;
    const adjustFont = () => {
      mark.style.fontSize = "100px";
      const style = getComputedStyle(mark);
      const room = mark.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      const size = Math.min(window.innerWidth * 0.18, room / Math.max(word.scrollWidth / 100, 0.01));
      mark.style.fontSize = `${Math.floor(size)}px`;
    };
    adjustFont();
    document.fonts?.ready.then(adjustFont);
    const observer = new ResizeObserver(adjustFont);
    observer.observe(mark);
    return () => observer.disconnect();
  }, [title]);

  let charIndex = 0;

  return (
    <section
      aria-label="Footer"
      {...modelChapter(media === "model" ? model : undefined)}
      className={cn("relative overflow-x-clip py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto w-[var(--container)]">
        {/* Navigation & Brand Grid Cells */}
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line lg:grid-cols-4">
          <div className="relative flex col-span-2 flex-col justify-between bg-card p-[clamp(1.25rem,2.5vw,2.25rem)] lg:col-span-1">
            <div aria-hidden className="absolute left-2.5 top-2.5 size-2.5 border-l border-t border-accent" />
            <div aria-hidden className="absolute right-2.5 top-2.5 size-2.5 border-r border-t border-accent" />
            <div aria-hidden className="absolute bottom-2.5 left-2.5 size-2.5 border-b border-l border-accent" />
            <div aria-hidden className="absolute bottom-2.5 right-2.5 size-2.5 border-b border-r border-accent" />
            <BlurReveal
              as="p"
              className="text-[length:var(--text-h3)] uppercase leading-[0.95] [font-family:var(--font-heading)] [overflow-wrap:anywhere]"
            >
              {title}
            </BlurReveal>
            <p className="mt-4 font-mono text-[length:var(--text-small)] uppercase text-muted-foreground">
              Cinematic Commercial Production Studio
            </p>
          </div>

          {columns.map((column, index) => (
            <div
              key={index}
              className="flex min-w-0 flex-col gap-[clamp(1rem,1.5vw,1.5rem)] bg-background p-[clamp(1.25rem,2.5vw,2.25rem)]"
            >
              <BlurReveal
                as="p"
                delay={index * 0.1}
                className="whitespace-nowrap font-mono text-[length:var(--text-small)] uppercase leading-none text-muted-foreground"
              >
                {column.title}
              </BlurReveal>
              <BlurReveal as="ul" delay={index * 0.1 + 0.05} className="flex flex-col gap-2.5">
                {column.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href={link.href}
                      className="text-[length:var(--text-body)] leading-[1.4] transition-opacity duration-[var(--dur-fast)] hover:opacity-50 [overflow-wrap:anywhere]"
                    >
                      {link.text}
                    </a>
                  </li>
                ))}
              </BlurReveal>
            </div>
          ))}
        </div>

        {/* Animated Dashed Line Accent */}
        <svg aria-hidden="true" className="my-[clamp(1.5rem,3vw,3rem)] block h-[2px] w-full text-foreground">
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

        {/* Giant Fitted Brand Wordmark Header */}
        <motion.h2
          ref={markRef}
          aria-label={title}
          initial={reduce ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true }}
          className="relative flex items-center justify-center overflow-hidden rounded-[var(--radius-card)] border border-line px-[clamp(1.25rem,3vw,3rem)] py-[clamp(2rem,4vw,4rem)] text-[length:var(--text-display)] uppercase leading-[0.9] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]"
        >
          <div aria-hidden="true" className="absolute inset-0 grid grid-cols-2 gap-px bg-line lg:grid-cols-4">
            <div className="bg-background" />
            <div className="bg-background" />
            <div className="hidden bg-background lg:block" />
            <div className="hidden bg-background lg:block" />
          </div>

          <div ref={wordRef} aria-hidden="true" className="relative flex whitespace-nowrap pb-[0.15em] -mb-[0.15em]">
            {Array.from(title).map((char) => {
              const key = charIndex++;
              return (
                <motion.div
                  key={key}
                  variants={{ hidden: { opacity: 0, y: "50%" }, show: { opacity: 1, y: 0 } }}
                  transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: key * 0.03 }}
                  className="inline-block whitespace-pre"
                >
                  {char}
                </motion.div>
              );
            })}
          </div>

          <div aria-hidden className="absolute left-2.5 top-2.5 size-2 bg-accent" />
          <div aria-hidden className="absolute right-2.5 top-2.5 size-2 bg-accent" />
          <div aria-hidden className="absolute bottom-2.5 left-2.5 size-2 bg-accent" />
          <div aria-hidden className="absolute bottom-2.5 right-2.5 size-2 bg-accent" />
        </motion.h2>

        {/* Legal & Bottom Links */}
        {bottomLinks.length > 0 && (
          <div className="mt-[clamp(1.5rem,3vw,2.5rem)] flex flex-wrap items-center justify-between gap-4 font-mono text-[length:var(--text-small)] uppercase text-muted-foreground">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {bottomLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="transition-colors duration-300 hover:text-foreground">
                    {link.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <style>{"@keyframes kit-dash-run{from{stroke-dashoffset:100}to{stroke-dashoffset:0}}"}</style>
    </section>
  );
}
