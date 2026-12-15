import { useRef, useState } from "react";
import { ArrowRight, Volume2, VolumeX, Instagram, Film } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BlurReveal from "@/components/kit/BlurReveal";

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

export default function SocialContentSection({
  counter = "01 / 01",
  label = "CAMPAIGN REEL & FEED POST",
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
  const [reelMuted, setReelMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const toggleSound = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setReelMuted(videoRef.current.muted);
    }
  };

  return (
    <section
      aria-label={label}
      className={cn("relative overflow-x-clip py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto w-[var(--container)]">
        {/* Header Grid Cell Block */}
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line lg:grid-cols-4">
          <BlurReveal
            as="div"
            className="flex flex-col gap-[0.5rem] bg-background p-[clamp(1.25rem,2vw,1.75rem)] lg:order-2"
          >
            <div className="flex items-center gap-[0.6em] font-mono text-[length:var(--text-label)]">
              <div aria-hidden className="size-[0.45em] shrink-0 bg-accent" />
              <p className="uppercase leading-[1.15]">{label}</p>
            </div>
            {counter && (
              <p className="pl-[1.05em] font-mono text-[length:var(--text-small)] uppercase text-muted-foreground">
                {counter}
              </p>
            )}
            {description && (
              <p className="mt-1 text-[length:var(--text-small)] text-muted-foreground leading-[1.4]">
                {description}
              </p>
            )}
          </BlurReveal>

          <div className="flex items-center justify-center bg-card p-[clamp(1.5rem,3vw,2.75rem)] lg:col-span-2 lg:order-1">
            <BlurReveal
              as="h2"
              words={`${title} ${subtitle}`}
              className="text-balance text-center text-[length:min(var(--text-h1),11cqi)] uppercase leading-[var(--heading-leading)] [font-family:var(--font-heading)] [overflow-wrap:anywhere]"
            />
          </div>

          <div className="relative hidden min-h-[8rem] bg-background lg:order-3 lg:block">
            <div
              aria-hidden
              className="absolute right-0 top-0 flex size-11 items-center justify-center border-b border-l border-line bg-card"
            >
              <div className="flex size-4 items-center justify-center rounded-full border border-foreground/50">
                <div className="size-1.5 rounded-full bg-foreground/60" />
              </div>
            </div>
            <div aria-hidden className="absolute bottom-[0.625rem] left-[0.625rem] size-2.5 border-b border-l border-foreground/40" />
            <div aria-hidden className="absolute bottom-[0.625rem] right-[0.625rem] size-2.5 border-b border-r border-foreground/40" />
          </div>
        </div>

        {/* Side-by-side Commercial Project Grid Cards: Vertical Reel & Feed Post */}
        <div className="mt-[clamp(1.5rem,3vw,3rem)] grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2">
          {/* Card 1: Vertical Reel */}
          <BlurReveal as="div" delay={0.1} className="relative flex flex-col bg-card p-[clamp(1rem,2vw,1.5rem)]">
            <div aria-hidden className="absolute left-2.5 top-2.5 size-2.5 border-l border-t border-accent z-10" />
            <div aria-hidden className="absolute right-2.5 top-2.5 size-2.5 border-r border-t border-accent z-10" />
            <div aria-hidden className="absolute bottom-2.5 left-2.5 size-2.5 border-b border-l border-accent z-10" />
            <div aria-hidden className="absolute bottom-2.5 right-2.5 size-2.5 border-b border-r border-accent z-10" />

            <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[var(--radius-image)] bg-background">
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
                className="btn-secondary !min-h-0 !py-1.5 !px-3.5 absolute bottom-3 right-3 z-20 font-mono text-[length:var(--text-small)] uppercase shadow-md backdrop-blur-md"
              >
                <span className="btn-label flex items-center gap-2">
                  {reelMuted ? (
                    <>
                      <VolumeX className="size-3.5 text-muted-foreground" />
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
            <div className="mt-3 flex items-center justify-between border-t border-line pt-3 font-mono text-[length:var(--text-small)] uppercase">
              <div className="flex items-center gap-2">
                <Film className="size-4 text-accent" />
                <span>Vertical Reel</span>
              </div>
              <span className="text-muted-foreground">9:16 Video</span>
            </div>
          </BlurReveal>

          {/* Card 2: Feed Post */}
          <BlurReveal as="div" delay={0.2} className="relative flex flex-col bg-card p-[clamp(1rem,2vw,1.5rem)]">
            <div aria-hidden className="absolute left-2.5 top-2.5 size-2.5 border-l border-t border-accent z-10" />
            <div aria-hidden className="absolute right-2.5 top-2.5 size-2.5 border-r border-t border-accent z-10" />
            <div aria-hidden className="absolute bottom-2.5 left-2.5 size-2.5 border-b border-l border-accent z-10" />
            <div aria-hidden className="absolute bottom-2.5 right-2.5 size-2.5 border-b border-r border-accent z-10" />

            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-image)] bg-background">
              <img
                src={feedImageSrc}
                alt={feedImageAlt}
                className="size-full object-cover object-center"
              />
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-line pt-3 font-mono text-[length:var(--text-small)] uppercase">
              <div className="flex items-center gap-2">
                <Instagram className="size-4 text-accent" />
                <span>Feed Post</span>
              </div>
              <span className="text-muted-foreground">4:5 Concept</span>
            </div>
          </BlurReveal>
        </div>

        {/* Action Button linking to existing inquiry form */}
        {ctaText && (
          <div className="mt-[clamp(2rem,3.5vw,3rem)] flex justify-center">
            <a href={ctaHref} className="btn-primary">
              <span className="btn-label inline-flex items-center gap-2">
                {ctaText}
                <ArrowRight className="size-4" />
              </span>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
