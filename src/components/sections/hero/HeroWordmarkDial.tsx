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
  loaderComplete?: boolean;
};

const WORDS = ["WE", "MAKE", "COMMERCIALS", "YOU", "DON’T", "SCROLL", "PAST"];

export default function HeroWordmarkDial({
  title = "DIGIMADE CREATIVE",
  videoSrc = "https://storage.googleapis.com/webild/users/user_3N1Z5N1rbH71PlI8fFvzA8ZRHAT/uploaded-1797306751968-evw3kcyn.mp4",
  posterSrc = "https://storage.googleapis.com/webild/users/user_3N1Z5N1rbH71PlI8fFvzA8ZRHAT/uploaded-1797304063291-r2h4jshw.webp",
  productImageAlt = "Hypercar front view commercial sequence at twilight",
  ariaLabel = "DigiMade Creative Hero - Hypercar Commercial",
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
    }
  };

  return (
    <section
      aria-label={ariaLabel ?? title}
      className={`relative min-h-svh w-full overflow-hidden bg-background text-foreground ${className ?? ""}`}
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

        {/* Soft top & bottom gradient overlays for video readability */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-background via-background/60 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-background via-background/80 to-transparent" />
      </div>

      {/* Top Fixed Sound Control (tagline removed) */}
      <div className="absolute top-4 right-4 z-30 sm:top-6 sm:right-6">
        <button
          onClick={toggleSound}
          type="button"
          aria-label={soundEnabled ? "Mute commercial sound" : "Sound On"}
          className="btn-secondary text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] shadow-md backdrop-blur-md"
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

      {/* Center Fixed Animated Word Headline */}
      <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-4">
        {!cleared && loaderComplete && wordIndex < WORDS.length && (
          <motion.h1
            key={wordIndex}
            initial={reduce ? false : { opacity: 0, scale: 0.9, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.05, y: -12 }}
            transition={{ duration: 0.2, ease: [0.215, 0.61, 0.355, 1] }}
            className="pointer-events-auto text-center text-balance bg-[linear-gradient(100deg,var(--foreground),var(--tint-1))] bg-clip-text text-[length:min(var(--text-h1)*1.6,11vw)] [font-family:var(--font-heading)] font-black leading-[0.9] uppercase tracking-[0.04em] text-transparent drop-shadow-2xl max-w-4xl"
          >
            {WORDS[wordIndex]}
          </motion.h1>
        )}
      </div>

      {/* Bottom Fixed Action Buttons (Get My Commercial Ideas + Watch Concept Film below it) */}
      <div className="absolute bottom-6 inset-x-0 z-30 flex flex-col items-center justify-center gap-3 px-4 sm:bottom-8">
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
    </section>
  );
}
