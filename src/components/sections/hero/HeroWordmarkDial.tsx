import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX, ArrowRight, Play } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

type HeroWordmarkDialProps = {
  title?: string;
  videoSrc?: string;
  posterSrc?: string;
  productImageAlt?: string;
  ariaLabel?: string;
  className?: string;
};

const WORDS = ["WE", "MAKE", "COMMERCIALS", "YOU", "DON’T", "SCROLL", "PAST"];

export default function HeroWordmarkDial({
  title = "DIGIMADE CREATIVE",
  videoSrc = "https://storage.googleapis.com/webild/users/user_3N1Z5N1rbH71PlI8fFvzA8ZRHAT/uploaded-1797306751968-evw3kcyn.mp4",
  posterSrc = "https://storage.googleapis.com/webild/users/user_3N1Z5N1rbH71PlI8fFvzA8ZRHAT/uploaded-1797304063291-r2h4jshw.webp",
  productImageAlt = "Hypercar front view commercial sequence at twilight",
  ariaLabel = "DigiMade Creative Hero - Hypercar Commercial",
  className,
}: HeroWordmarkDialProps) {
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const [cleared, setCleared] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (cleared) return;

    if (wordIndex < WORDS.length) {
      const timer = setTimeout(() => {
        setWordIndex((prev) => prev + 1);
      }, 700);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        setCleared(true);
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [wordIndex, cleared]);

  const toggleSound = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setSoundEnabled(!videoRef.current.muted);
    }
  };

  return (
    <section
      aria-label={ariaLabel ?? title}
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
          className="size-full object-cover object-center max-sm:object-contain max-sm:max-h-[85vh] transition-all duration-300"
        />

        {/* Soft top & bottom gradient overlays so the central hypercar stays unobstructed while text remains readable */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-background via-background/60 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-background via-background/80 to-transparent" />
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
          aria-label={soundEnabled ? "Mute commercial sound" : "Sound On"}
          className="btn-secondary text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] shadow-md"
        >
          <span className="btn-label flex items-center gap-2">
            {soundEnabled ? (
              <>
                <Volume2 className="size-4 text-accent animate-pulse" />
                <span>MUTE SOUND</span>
              </>
            ) : (
              <>
                <VolumeX className="size-4 text-foreground/60" />
                <span>SOUND ON</span>
              </>
            )}
          </span>
        </button>
      </div>

      {/* Main Animated Word-by-Word Headline & CTA Overlay */}
      <div className="relative z-20 my-auto flex flex-col items-center justify-center text-center py-8 min-h-[16rem]">
        {!cleared && wordIndex < WORDS.length ? (
          <motion.h1
            key={wordIndex}
            initial={reduce ? false : { opacity: 0, scale: 0.9, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.05, y: -14 }}
            transition={{ duration: 0.3, ease: [0.215, 0.61, 0.355, 1] }}
            className="text-balance bg-[linear-gradient(100deg,var(--foreground),var(--tint-1))] bg-clip-text text-[length:min(var(--text-h1)*1.6,12vw)] [font-family:var(--font-heading)] font-black leading-[0.9] uppercase tracking-[0.04em] text-transparent drop-shadow-2xl"
          >
            {WORDS[wordIndex]}
          </motion.h1>
        ) : (
          /* Empty space when text clears so the hypercar remains completely unobstructed */
          <div className="h-12" aria-hidden="true" />
        )}

        {/* Always visible Inquiry CTA Button */}
        <div className="pt-6 flex flex-wrap items-center justify-center gap-4">
          <a href="#contact" className="btn-primary shadow-xl backdrop-blur-md">
            <span className="btn-label inline-flex items-center gap-2">
              Get My Commercial Ideas
              <ArrowRight className="size-4" />
            </span>
          </a>

          <a href="#profile" className="btn-secondary backdrop-blur-md">
            <span className="btn-label inline-flex items-center gap-2">
              <Play className="size-3.5 fill-current text-foreground" />
              Watch Concept Film
            </span>
          </a>
        </div>
      </div>

      {/* Bottom Footer Meta */}
      <div className="relative z-20 flex items-end justify-between w-full max-w-[var(--container)] mx-auto">
        <div className="flex flex-col gap-0.5">
          <div className="flex items-center gap-2 text-[length:var(--text-label)] [font-family:var(--font-label)] tracking-[var(--label-tracking)] text-accent uppercase">
            <svg aria-hidden="true" width="7" height="7" viewBox="0 0 8 8" fill="none" className="text-accent">
              <path fill="currentColor" d="M3.5 0h1v8h-1z" />
              <path fill="currentColor" d="M8 3.5v1H0v-1z" />
            </svg>
            <span>CONCEPT FILM</span>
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

