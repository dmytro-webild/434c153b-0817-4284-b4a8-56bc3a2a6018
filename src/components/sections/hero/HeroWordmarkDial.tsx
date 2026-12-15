import { useRef, useState } from "react";
import { Volume2, VolumeX, ArrowRight, Play } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { modelChapter, type ModelChapter } from "@/components/kit/modelPose";

type HeroWordmarkDialProps = {
  title?: string;
  videoSrc?: string;
  posterSrc?: string;
  productImageAlt?: string;
  ariaLabel?: string;
  className?: string;
  modelPose?: ModelChapter;
};

export default function HeroWordmarkDial({
  title = "DIGIMADE CREATIVE",
  videoSrc = "https://storage.googleapis.com/webild/users/user_3N1Z5N1rbH71PlI8fFvzA8ZRHAT/uploaded-1797304063289-vf67gyft.mp4",
  posterSrc = "https://storage.googleapis.com/webild/users/user_3N1Z5N1rbH71PlI8fFvzA8ZRHAT/uploaded-1797304063291-r2h4jshw.webp",
  productImageAlt = "Hypercar front view commercial sequence at twilight",
  ariaLabel = "DigiMade Creative Hero - Hypercar Commercial",
  className,
  modelPose = [
    { opacity: 1, y: 0, at: 0 },
    { opacity: 1, y: -1.5, at: 1 },
  ],
}: HeroWordmarkDialProps) {
  const [soundEnabled, setSoundEnabled] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();

  const toggleSound = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setSoundEnabled(!videoRef.current.muted);
    }
  };

  return (
    <section
      aria-label={ariaLabel ?? title}
      {...modelChapter(modelPose)}
      className={`relative min-h-svh w-full flex flex-col justify-between overflow-hidden bg-background text-foreground pt-[5rem] pb-[2rem] px-[var(--gutter)] ${className ?? ""}`}
    >
      {/* Background / Centered Hypercar Video container */}
      <div className="absolute inset-0 z-0 flex items-center justify-center overflow-hidden bg-background">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          poster={posterSrc}
          src={videoSrc}
          aria-label={productImageAlt}
          className="size-full object-contain md:object-cover object-center transition-all duration-300"
        />

        {/* Soft top & bottom gradient overlays so the central hypercar stays unobstructed while text remains readable */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-background via-background/60 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-background via-background/80 to-transparent" />
      </div>

      {/* Top Header & Sound Control */}
      <div className="relative z-20 flex items-center justify-between w-full max-w-[var(--container)] mx-auto pt-2">
        <div className="flex items-center gap-2">
          <svg aria-hidden="true" width="9" height="9" viewBox="0 0 8 8" fill="none" className="text-accent">
            <path fill="currentColor" d="M3.5 0h1v8h-1z" />
            <path fill="currentColor" d="M8 3.5v1H0v-1z" />
          </svg>
          <p className="text-[length:var(--text-label)] [font-family:var(--font-label)] tracking-[var(--label-tracking)] text-accent uppercase">
            YOUR BUSINESS. YOUR BRAND. YOUR NEXT COMMERCIAL.
          </p>
        </div>

        {/* Sound Toggle Button */}
        <button
          onClick={toggleSound}
          type="button"
          aria-label={soundEnabled ? "Mute commercial sound" : "Enable commercial sound"}
          className="btn-secondary text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)]"
        >
          <span className="btn-label flex items-center gap-2">
            {soundEnabled ? (
              <>
                <Volume2 className="size-4 text-accent animate-pulse" />
                <span>SOUND ON</span>
              </>
            ) : (
              <>
                <VolumeX className="size-4 text-foreground/60" />
                <span>ENABLE SOUND</span>
              </>
            )}
          </span>
        </button>
      </div>

      {/* Main Landing Headline & CTA Overlay (Car remains clear in center focal area) */}
      <div className="relative z-20 my-auto flex flex-col items-center justify-center text-center py-12">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.215, 0.61, 0.355, 1] }}
          className="max-w-4xl space-y-6"
        >
          {/* Main Headline */}
          <h1 className="text-balance bg-[linear-gradient(100deg,var(--foreground),var(--tint-1))] bg-clip-text text-[length:min(var(--text-h1)*1.3,9.5vw)] [font-family:var(--font-heading)] font-light leading-[0.92] [text-transform:var(--display-case,uppercase)] tracking-[var(--heading-tracking,0.01em)] text-transparent drop-shadow-2xl">
            We make commercials you don’t scroll past.
          </h1>

          <p className="mx-auto max-w-2xl text-[length:var(--text-body-lg)] [font-family:var(--font-body)] font-normal leading-relaxed text-foreground/80 drop-shadow-md">
            AI-powered cinematic advertising for luxury vehicles, global brands, and high-growth businesses.
          </p>

          {/* Prominent CTAs - Get My Commercial Ideas visible and clickable */}
          <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
            <a href="#contact" className="btn-primary">
              <span className="btn-label inline-flex items-center gap-2">
                Get My Commercial Ideas
                <ArrowRight className="size-4" />
              </span>
            </a>

            <a href="#profile" className="btn-secondary">
              <span className="btn-label inline-flex items-center gap-2">
                <Play className="size-3.5 fill-current text-foreground" />
                Watch Concept Film
              </span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Bottom Footer Meta */}
      <div className="relative z-20 flex items-end justify-between w-full max-w-[var(--container)] mx-auto">
        <div className="flex flex-col gap-0.5">
          <div className="flex items-center gap-2 text-[length:var(--text-label)] [font-family:var(--font-label)] tracking-[var(--label-tracking)] text-accent uppercase">
            <svg aria-hidden="true" width="7" height="7" viewBox="0 0 8 8" fill="none" className="text-accent">
              <path fill="currentColor" d="M3.5 0h1v8h-1z" />
              <path fill="currentColor" d="M8 3.5v1H0v-1z" />
            </svg>
            <span>HYPERCAR REEL</span>
          </div>
          <p className="text-[length:var(--text-small)] [font-family:var(--font-body)] font-medium text-foreground/80">
            Cinematic Hypercar Commercial Production
          </p>
        </div>

        <div className="hidden text-[length:var(--text-label)] [font-family:var(--font-label)] tracking-[var(--label-tracking)] uppercase text-foreground/40 sm:block">
          <span>01 // CINEMATIC AUTOMOTIVE</span>
        </div>
      </div>
    </section>
  );
}
