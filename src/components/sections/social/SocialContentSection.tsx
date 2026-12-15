import { useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Volume2, VolumeX, Instagram, Film } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type SocialContentSectionProps = {
  counter?: string;
  label?: string;
  title?: string;
  subtitle?: string;
  description?: string;
  reelSrc?: string;
  feedImageSrc?: string;
  feedImageAlt?: string;
  ctaText?: string;
  ctaHref?: string;
  className?: string;
};

const EASE = [0.19, 1, 0.22, 1] as const;

export default function SocialContentSection({
  counter = "01 / 01",
  label = "SOCIAL CONTENT",
  title = "Midnight Ignition",
  subtitle = "Concept Campaign",
  description = "Full social media commercial asset package, combining a high-impact vertical Reel with a refined feed post concept.",
  reelSrc = "https://storage.googleapis.com/webild/users/user_3N1Z5N1rbH71PlI8fFvzA8ZRHAT/uploaded-1797308227399-52h8g656.mp4",
  feedImageSrc = "https://storage.googleapis.com/webild/users/user_3N1Z5N1rbH71PlI8fFvzA8ZRHAT/uploaded-1797308227396-7qocpexu.jpg",
  feedImageAlt = "Midnight Ignition - Concept Post showing Bugatti hypercar with Make An Entrance headline",
  ctaText = "Make this for my brand",
  ctaHref = "#contact",
  className,
}: SocialContentSectionProps) {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const [reelMuted, setReelMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const toggleSound = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setReelMuted(videoRef.current.muted);
    }
  };

  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 12 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -10% 0px" },
    transition: { duration: kit.slow, ease: EASE, delay },
  });

  const draw = (axis: "x" | "y", delay: number) => ({
    initial: reduce ? false : axis === "x" ? { scaleX: 0 } : { scaleY: 0 },
    whileInView: axis === "x" ? { scaleX: 1 } : { scaleY: 1 },
    viewport: { once: true, margin: "0px 0px -10% 0px" },
    transition: { duration: 1.6, ease: EASE, delay },
  });

  return (
    <section
      aria-label={label}
      className={cn(
        "relative overflow-x-clip py-[var(--section-space)] text-foreground bg-background",
        className
      )}
    >
      {/* Structural Hairline Accent matching site style */}
      <motion.div
        aria-hidden="true"
        {...draw("y", 0)}
        className="pointer-events-none absolute inset-y-0 left-1/2 w-px origin-top bg-foreground/10"
      />

      <div className="relative mx-auto flex w-[var(--container)] flex-col items-center">
        {/* Crosshair Icon */}
        <motion.div {...fade(0)} className="flex items-center justify-center">
          <svg
            aria-hidden="true"
            width="9"
            height="9"
            viewBox="0 0 8 8"
            fill="none"
            className="text-foreground"
          >
            <path fill="currentColor" d="M3.5 0h1v8h-1z" />
            <path fill="currentColor" d="M8 3.5v1H0v-1z" />
          </svg>
        </motion.div>

        {counter && (
          <motion.p
            {...fade(0.05)}
            className="mt-[clamp(0.5rem,0.8vw,0.75rem)] text-[length:var(--text-label)] uppercase leading-none text-foreground/40"
          >
            {counter}
          </motion.p>
        )}

        {label && (
          <motion.p
            {...fade(0.1)}
            className="mt-[clamp(0.75rem,1vw,1rem)] text-[length:var(--text-small)] leading-[0.9] text-accent [font-family:var(--font-heading)] uppercase tracking-wider"
          >
            {label}
          </motion.p>
        )}

        <motion.h2
          {...fade(0.15)}
          className="mt-[clamp(0.875rem,1.1vw,1.25rem)] text-balance text-center bg-[linear-gradient(100deg,color-mix(in_srgb,var(--foreground)_72%,var(--tint-3)),var(--foreground)_70%)] bg-clip-text text-[length:min(var(--text-h2),9vw)] font-light leading-[1] uppercase tracking-[0.05em] text-transparent [font-family:var(--font-heading)] [overflow-wrap:anywhere]"
        >
          {title} — {subtitle}
        </motion.h2>

        {description && (
          <motion.p
            {...fade(0.2)}
            className="mt-[clamp(1rem,1.4vw,1.25rem)] max-w-[24rem] text-balance text-center text-[length:var(--text-small)] leading-[1.4] text-foreground/50"
          >
            {description}
          </motion.p>
        )}

        {/* Side-by-side Commercial Project Display: Vertical Reel & Feed Post */}
        <motion.div
          {...fade(0.25)}
          className="mt-[clamp(2rem,4vw,3.5rem)] grid w-full max-w-5xl grid-cols-1 items-start gap-[var(--gap)] sm:grid-cols-2"
        >
          {/* Card 1: Vertical Reel */}
          <div className="kit-card group relative flex flex-col overflow-hidden border border-foreground/15 p-3 sm:p-4 transition-colors duration-300 hover:border-foreground/30">
            <div className="relative aspect-[9/16] w-full overflow-hidden bg-background">
              <video
                ref={videoRef}
                src={reelSrc}
                autoPlay
                loop
                muted
                playsInline
                className="size-full object-cover object-center"
              />
              <button
                onClick={toggleSound}
                type="button"
                aria-label={reelMuted ? "Unmute reel sound" : "Mute reel sound"}
                className="btn-secondary !min-h-0 !py-1.5 !px-3.5 absolute bottom-3 right-3 z-10 text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] shadow-md backdrop-blur-md"
              >
                <span className="btn-label flex items-center gap-2">
                  {reelMuted ? (
                    <>
                      <VolumeX className="size-3.5 text-foreground/60" />
                      <span>SOUND ON</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="size-3.5 text-accent animate-pulse" />
                      <span>MUTE SOUND</span>
                    </>
                  )}
                </span>
              </button>
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-foreground/10 pt-3">
              <div className="flex items-center gap-2">
                <Film className="size-4 text-accent" />
                <span className="text-[length:var(--text-small)] uppercase [font-family:var(--font-heading)] text-foreground/80 tracking-wider">
                  Vertical Reel
                </span>
              </div>
              <span className="text-[length:var(--text-label)] uppercase text-foreground/40">
                9:16 Video
              </span>
            </div>
          </div>

          {/* Card 2: Feed Post */}
          <div className="kit-card group relative flex flex-col overflow-hidden border border-foreground/15 p-3 sm:p-4 transition-colors duration-300 hover:border-foreground/30">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-background">
              <img
                src={feedImageSrc}
                alt={feedImageAlt}
                className="size-full object-cover object-center"
              />
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-foreground/10 pt-3">
              <div className="flex items-center gap-2">
                <Instagram className="size-4 text-accent" />
                <span className="text-[length:var(--text-small)] uppercase [font-family:var(--font-heading)] text-foreground/80 tracking-wider">
                  Feed Post
                </span>
              </div>
              <span className="text-[length:var(--text-label)] uppercase text-foreground/40">
                4:5 Concept
              </span>
            </div>
          </div>
        </motion.div>

        {/* Action Button linking to existing inquiry form */}
        {ctaText && (
          <motion.div {...fade(0.3)} className="mt-[clamp(2rem,3.5vw,3rem)] flex justify-center">
            <a href={ctaHref} className="btn-primary shadow-xl backdrop-blur-md">
              <span className="btn-label inline-flex items-center gap-2">
                {ctaText}
                <ArrowRight className="size-4" />
              </span>
            </a>
          </motion.div>
        )}
      </div>
    </section>
  );
}
