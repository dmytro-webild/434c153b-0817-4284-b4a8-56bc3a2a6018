import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX, ArrowRight, Play } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import BlurReveal from "@/components/kit/BlurReveal";

type HeroWordmarkDialProps = {
  title?: string;
  subtitle?: string;
  videoSrc?: string;
  posterSrc?: string;
  productImageAlt?: string;
  ariaLabel?: string;
  className?: string;
  loaderComplete?: boolean;
};

const WORDS = ["WE", "MAKE", "COMMERCIALS", "YOU", "DON’T", "SCROLL", "PAST"];

export default function HeroWordmarkDial({
  title = "DIGIMADE CREATIVE",
  subtitle = "Citrus Can Commercial Set",
  posterSrc = "https://storage.googleapis.com/webild/users/user_3N1Z5N1rbH71PlI8fFvzA8ZRHAT/uploaded-1797304063291-r2h4jshw.webp",
  productImageAlt = "Citrus Can on Cobalt Plinth Photographic Commercial Set",
  ariaLabel = "DigiMade Creative Hero - Citrus Can Commercial Set",
  className,
  loaderComplete = true,
}: HeroWordmarkDialProps) {
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const [cleared, setCleared] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!loaderComplete || cleared) return;

    if (wordIndex < WORDS.length) {
      const timer = setTimeout(() => {
        setWordIndex((prev) => prev + 1);
      }, 350);
      return () => clearTimeout(timer);
    } else {
      setCleared(true);
    }
  }, [loaderComplete, wordIndex, cleared]);

  const toggleSound = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setSoundEnabled(!videoRef.current.muted);
    } else {
      setSoundEnabled(!soundEnabled);
    }
  };

  return (
    <section
      aria-label={ariaLabel ?? title}
      className={`relative min-h-svh w-full overflow-hidden bg-background text-foreground pt-[5.5rem] pb-[3rem] ${className ?? ""}`}
    >
      {/* Fallback image when 3D model is not present or failed */}
      <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden bg-background">
        <div className="hidden [.model-failed_&]:block absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_40%,#0f388a_0%,#050a14_100%)] opacity-80" />
        <img
          src={posterSrc}
          alt={productImageAlt}
          className="hidden [.model-failed_&]:block size-full object-cover opacity-60"
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-background via-background/60 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-background via-background/80 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-8.5rem)] w-[var(--container)] flex-col justify-between">
        {/* Top Header Bar: Corner-ticked status pill and Sound Control */}
        <div className="flex w-full items-center justify-between gap-4">
          <div className="relative flex items-center gap-[0.5em] rounded-[var(--radius-card)] border border-line bg-card px-[1rem] py-[0.5rem] font-mono text-[length:var(--text-label)] uppercase">
            <div aria-hidden className="absolute left-1.5 top-1.5 size-1.5 border-l border-t border-accent" />
            <div aria-hidden className="absolute right-1.5 top-1.5 size-1.5 border-r border-t border-accent" />
            <div aria-hidden className="size-[0.45em] shrink-0 bg-accent animate-pulse" />
            <span className="truncate">
              {title} — {subtitle}
            </span>
          </div>

          <button
            onClick={toggleSound}
            type="button"
            aria-label={soundEnabled ? "Mute commercial sound" : "Sound On"}
            className="btn-secondary font-mono text-[length:var(--text-small)] uppercase shadow-md backdrop-blur-md"
          >
            <span className="btn-label flex items-center gap-2">
              {soundEnabled ? (
                <>
                  <Volume2 className="size-4 text-accent animate-pulse" />
                  <span>MUTE SOUND</span>
                </>
              ) : (
                <>
                  <VolumeX className="size-4 text-muted-foreground" />
                  <span>SOUND ON</span>
                </>
              )}
            </span>
          </button>
        </div>

        {/* Center Animated Word Mark / Headline */}
        <div className="my-auto flex flex-col items-center justify-center py-[2svh] text-center">
          <BlurReveal as="div" className="flex flex-col items-center justify-center">
            <p className="font-mono text-[length:var(--text-small)] uppercase tracking-wider text-muted-foreground">
              Photographic Commercial Set
            </p>
            <h1 className="mt-2 max-w-4xl text-balance text-[length:var(--text-display)] uppercase leading-[var(--heading-leading)] [font-family:var(--font-heading)] [overflow-wrap:anywhere]">
              {title}
            </h1>
            <svg aria-hidden="true" viewBox="0 0 800 1" className="my-4 h-auto w-full max-w-xl overflow-visible">
              <line
                x1="0"
                y1="0.5"
                x2="800"
                y2="0.5"
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="20 5"
                className="[animation:kit-dash-run_5s_linear_infinite] motion-reduce:[animation:none]"
              />
            </svg>
            <p className="font-mono text-[length:var(--text-label)] uppercase leading-[1.1] text-accent">
              {subtitle}
            </p>
          </BlurReveal>

          {/* Sequence Words */}
          {!cleared && loaderComplete && wordIndex < WORDS.length && (
            <div className="mt-6 flex justify-center">
              <motion.span
                key={wordIndex}
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="rounded-[var(--radius-card)] border border-accent/40 bg-accent/10 px-4 py-1.5 font-mono text-[length:var(--text-h3)] uppercase tracking-widest text-accent"
              >
                {WORDS[wordIndex]}
              </motion.span>
            </div>
          )}
        </div>

        {/* Bottom Actions Bar */}
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2">
          <div className="flex items-center justify-center bg-card p-[0.75rem]">
            <a href="#contact" className="btn-primary w-full justify-center">
              <span className="btn-label inline-flex items-center gap-2">
                Get My Commercial Ideas
                <ArrowRight className="size-4" />
              </span>
            </a>
          </div>
          <div className="flex items-center justify-center bg-card p-[0.75rem]">
            <a href="#social" className="btn-secondary w-full justify-center">
              <span className="btn-label inline-flex items-center gap-2">
                <Play className="size-3.5 fill-current text-foreground" />
                Watch Concept Film
              </span>
            </a>
          </div>
        </div>
      </div>

      <style>{"@keyframes kit-dash-run{from{stroke-dashoffset:100}to{stroke-dashoffset:0}}"}</style>
    </section>
  );
}
