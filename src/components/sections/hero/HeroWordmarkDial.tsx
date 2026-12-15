import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { Volume2, VolumeX, ArrowRight, Play } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import MidnightBugatti from "@/components/models/MidnightBugatti";
import ModelErrorBoundary from "@/components/kit/ModelErrorBoundary";
import { createBugattiAudioContext, playEngineAndBass } from "@/utils/bugattiSound";

type Colorway = { name: string };

type HeroWordmarkDialProps = {
  title?: string;
  modelPose?: Record<string, unknown>;
  colorLabel?: string;
  items?: Colorway[];
  modelLabel?: string;
  model?: string;
  introDelay?: number;
  media?: "model" | "image";
  productImageSrc?: string;
  productImageAlt?: string;
  ariaLabel?: string;
  className?: string;
};

const SEQUENCE_DURATION = 6.4; // 6.4 seconds sequence loop

type SceneAnimatorProps = {
  isMobile: boolean;
  soundEnabled: boolean;
  audioCtxRef: React.RefObject<AudioContext | null>;
  onPhaseChange?: (phase: number) => void;
};

function BugattiScene({ isMobile, soundEnabled, audioCtxRef, onPhaseChange }: SceneAnimatorProps) {
  const { camera } = useThree();
  const sceneRigRef = useRef<THREE.Group>(null);
  const carGroupRef = useRef<THREE.Group>(null);
  const trailGroupRef = useRef<THREE.Group>(null);
  const spotlightRef = useRef<THREE.SpotLight>(null);
  const keylightRef = useRef<THREE.DirectionalLight>(null);

  const playedSoundForCycle = useRef(false);

  useFrame(({ clock }) => {
    const elapsed = clock.getElapsedTime();
    const cycleTime = elapsed % SEQUENCE_DURATION;

    // Phase identification
    // Phase 1: 0.0s - 1.8s -> Headlight close-up
    // Phase 2: 1.8s - 3.8s -> Low front 3/4 pull back
    // Phase 3: 3.8s - 5.0s -> Car blasts past lens with whip-pan & light trails
    // Phase 4: 5.0s - 5.4s -> Clean cut to black
    // Phase 5: 5.4s - 6.4s -> Land on headline
    let phase = 1;
    if (cycleTime >= 1.8 && cycleTime < 3.8) phase = 2;
    else if (cycleTime >= 3.8 && cycleTime < 5.0) phase = 3;
    else if (cycleTime >= 5.0 && cycleTime < 5.4) phase = 4;
    else if (cycleTime >= 5.4) phase = 5;

    onPhaseChange?.(phase);

    if (cycleTime < 0.2) {
      playedSoundForCycle.current = false;
    }

    if (!carGroupRef.current) return;

    if (sceneRigRef.current) {
      sceneRigRef.current.rotation.z = 0;
    }

    if (phase === 1) {
      // Phase 1: Extreme close-up of midnight-blue Bugatti headlight
      const p = Math.min(1, cycleTime / 1.8);
      const easeP = p * p * (3 - 2 * p);

      carGroupRef.current.position.set(0, 0, 0);
      carGroupRef.current.rotation.set(0, 0, 0);

      // Desktop vs Mobile framing for close-up
      const startCam = isMobile ? new THREE.Vector3(2.1, 0.62, 0.95) : new THREE.Vector3(1.85, 0.54, 0.78);
      const targetCam = isMobile ? new THREE.Vector3(2.2, 0.65, 1.05) : new THREE.Vector3(1.95, 0.58, 0.88);

      camera.position.lerpVectors(startCam, targetCam, easeP);

      // Focus directly on front headlight
      const headlightFocus = new THREE.Vector3(2.15, 0.54, 0.62);
      camera.lookAt(headlightFocus);

      if (spotlightRef.current) {
        spotlightRef.current.intensity = 10.0;
        spotlightRef.current.position.set(3.0, 1.8, 1.8);
      }
      if (trailGroupRef.current) trailGroupRef.current.visible = false;
    } else if (phase === 2) {
      // Phase 2: Pull back for low front three-quarter reveal
      const p = Math.min(1, (cycleTime - 1.8) / 2.0);
      const easeP = p * p * (3 - 2 * p);

      carGroupRef.current.position.set(0, 0, 0);
      carGroupRef.current.rotation.set(0, THREE.MathUtils.degToRad(22 * (1 - easeP * 0.3)), 0);

      const closeCam = isMobile ? new THREE.Vector3(2.2, 0.65, 1.05) : new THREE.Vector3(1.95, 0.58, 0.88);
      const revealCam = isMobile ? new THREE.Vector3(4.2, 0.92, 3.4) : new THREE.Vector3(3.1, 0.62, 2.5);

      camera.position.lerpVectors(closeCam, revealCam, easeP);

      const carCenter = new THREE.Vector3(0.2, 0.45, 0);
      camera.lookAt(carCenter);

      if (spotlightRef.current) {
        spotlightRef.current.intensity = 7.0;
        spotlightRef.current.position.set(4.5, 3.5, 3.5);
      }
      if (trailGroupRef.current) trailGroupRef.current.visible = false;
    } else if (phase === 3) {
      // Phase 3: First bass hit -> Car blasts past lens with whip-pan & light trails
      const p = Math.min(1, (cycleTime - 3.8) / 1.2);
      const blastP = p * p * p * 1.5;

      // Sound trigger at first bass hit
      if (soundEnabled && !playedSoundForCycle.current && audioCtxRef.current) {
        playedSoundForCycle.current = true;
        playEngineAndBass(audioCtxRef.current);
      }

      // Car blasts forward
      const carX = blastP * 16.0;
      carGroupRef.current.position.set(carX, 0, 0);

      // Camera whip-pan tracking
      const baseCam = isMobile ? new THREE.Vector3(3.8, 0.8, 2.8) : new THREE.Vector3(2.6, 0.55, 2.0);
      camera.position.copy(baseCam);

      // Whip pan lookAt target follows car
      const targetLook = new THREE.Vector3(carX * 0.75, 0.45, 0);
      camera.lookAt(targetLook);

      // Add camera tilt during whip pan via scene rig group
      if (sceneRigRef.current) {
        sceneRigRef.current.rotation.z = Math.sin(p * Math.PI) * 0.14;
      }

      // Show light trails
      if (trailGroupRef.current) {
        trailGroupRef.current.visible = true;
        trailGroupRef.current.position.set(carX - 2.0, 0.5, 0);
        trailGroupRef.current.scale.set(Math.min(3.5, p * 5.0 + 0.5), 1, 1);
      }
    } else if (phase === 4) {
      // Phase 4: Clean cut to black
      if (trailGroupRef.current) trailGroupRef.current.visible = false;
      carGroupRef.current.position.set(0, -20, 0);
    } else if (phase === 5) {
      // Phase 5: Hold black cut for landing on headline
      if (trailGroupRef.current) trailGroupRef.current.visible = false;
      carGroupRef.current.position.set(0, -20, 0);
    }
  });

  return (
    <group ref={sceneRigRef}>
      {/* Studio Lighting Setup matching Site Palette */}
      <ambientLight intensity={0.5} color="#0b1c1f" />
      <directionalLight ref={keylightRef} position={[5, 6, 4]} intensity={2.2} color="#e2efee" castShadow />
      <spotLight ref={spotlightRef} position={[3, 2, 2]} intensity={7.0} color="#6fbcb6" angle={0.6} penumbra={0.6} />
      <pointLight position={[-4, 3, -3]} intensity={3.5} color="#8fb0ad" />
      <pointLight position={[0, -0.5, 2]} intensity={1.5} color="#163034" />

      {/* Bugatti Chiron 3D Model */}
      <group ref={carGroupRef}>
        <MidnightBugatti color="#0b1c2e" headlightsOn={true} />
      </group>

      {/* Light Trails Streaks */}
      <group ref={trailGroupRef} visible={false}>
        {/* Headlight Light Trails matching site tint */}
        <mesh position={[-2.0, 0.05, 0.6]} rotation-y={Math.PI / 2}>
          <boxGeometry args={[0.08, 0.04, 5.0]} />
          <meshBasicMaterial color="#e2efee" transparent opacity={0.85} />
        </mesh>
        <mesh position={[-2.0, 0.05, -0.6]} rotation-y={Math.PI / 2}>
          <boxGeometry args={[0.08, 0.04, 5.0]} />
          <meshBasicMaterial color="#e2efee" transparent opacity={0.85} />
        </mesh>
        {/* Taillight Red Light Trails */}
        <mesh position={[-3.0, 0.15, 0.0]} rotation-y={Math.PI / 2}>
          <boxGeometry args={[0.06, 0.06, 6.0]} />
          <meshBasicMaterial color="#ff0033" transparent opacity={0.9} />
        </mesh>
      </group>

      {/* Dark Reflective Studio Floor */}
      <mesh rotation-x={-Math.PI / 2} position={[0, -0.01, 0]} receiveShadow>
        <planeGeometry args={[80, 80]} />
        <meshStandardMaterial color="#071315" roughness={0.25} metalness={0.8} />
      </mesh>
    </group>
  );
}

export default function HeroWordmarkDial({
  title = "DIGIMADE CREATIVE",
  productImageSrc = "https://images.pexels.com/photos/5895627/pexels-photo-5895627.jpeg?auto=compress&w=1200",
  productImageAlt = "Midnight-blue Bugatti Chiron hypercar in cinematic studio stage",
  ariaLabel = "DigiMade Creative Hero - Bugatti Commercial Sequence",
  className,
}: HeroWordmarkDialProps) {
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [phase, setPhase] = useState(1);
  const [hasError, setHasError] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const toggleSound = () => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = createBugattiAudioContext();
    }
    if (audioCtxRef.current && audioCtxRef.current.state === "suspended") {
      void audioCtxRef.current.resume();
    }
    const nextState = !soundEnabled;
    setSoundEnabled(nextState);
    if (nextState && audioCtxRef.current) {
      playEngineAndBass(audioCtxRef.current);
    }
  };

  return (
    <section
      data-model='[{"opacity":0}]'
      aria-label={ariaLabel ?? title}
      className={`relative h-svh min-h-[38.5rem] w-full overflow-hidden bg-background text-foreground ${className ?? ""}`}
    >
      {/* 3D Canvas or Fallback */}
      <div className="absolute inset-0 z-0">
        {!hasError ? (
          <ModelErrorBoundary onError={() => setHasError(true)}>
            <Canvas
              gl={{ antialias: true, alpha: true }}
              camera={{ fov: isMobile ? 48 : 38, position: [2, 0.6, 1.5] }}
              style={{ width: "100%", height: "100%" }}
            >
              <BugattiScene
                isMobile={isMobile}
                soundEnabled={soundEnabled}
                audioCtxRef={audioCtxRef}
                onPhaseChange={setPhase}
              />
            </Canvas>
          </ModelErrorBoundary>
        ) : null}

        {/* Video or Still Fallback for 3D Failure Scenarios */}
        {hasError && (
          <div className="relative size-full overflow-hidden">
            <video
              autoPlay
              muted
              loop
              playsInline
              src="https://videos.pexels.com/video-files/8089523/8089523-sd_960_506_25fps.mp4"
              poster={productImageSrc}
              aria-label={productImageAlt}
              className="size-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
          </div>
        )}
      </div>

      {/* Studio Cut to Black Overlay during Phase 4 & 5 */}
      <div
        className={`pointer-events-none absolute inset-0 z-10 bg-background transition-opacity duration-300 ${
          phase >= 4 ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Top Navigation / Status Header */}
      <div className="absolute top-[1.25rem] left-[var(--gutter)] right-[var(--gutter)] z-30 flex items-center justify-between lg:top-[2rem]">
        <div className="flex items-center gap-2">
          <svg aria-hidden="true" width="9" height="9" viewBox="0 0 8 8" fill="none" className="text-accent">
            <path fill="currentColor" d="M3.5 0h1v8h-1z" />
            <path fill="currentColor" d="M8 3.5v1H0v-1z" />
          </svg>
          <p className="text-[length:var(--text-label)] [font-family:var(--font-label)] tracking-[var(--label-tracking)] text-accent uppercase">
            YOUR BUSINESS. YOUR BRAND. YOUR NEXT COMMERCIAL.
          </p>
        </div>

        {/* Enable Sound Toggle Button */}
        <button
          onClick={toggleSound}
          type="button"
          aria-label={soundEnabled ? "Mute engine and music" : "Enable sound for engine and music"}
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

      {/* Main Landing Headline & Call to Action Overlay */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-[var(--gutter)] text-center">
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

          <p className="mx-auto max-w-2xl text-[length:var(--text-body-lg)] [font-family:var(--font-body)] font-normal leading-relaxed text-foreground/75">
            AI-powered cinematic advertising for luxury vehicles, global brands, and high-growth businesses.
          </p>

          {/* Prominent CTA - Get My Commercial Ideas (Visible and Clickable from the start) */}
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
                Watch 95 Auto Club Reel
              </span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Bottom Bar Details */}
      <div className="absolute bottom-[1.25rem] left-[var(--gutter)] right-[var(--gutter)] z-30 flex items-end justify-between lg:bottom-[2rem]">
        <div className="flex flex-col gap-0.5">
          <div className="flex items-center gap-2 text-[length:var(--text-label)] [font-family:var(--font-label)] tracking-[var(--label-tracking)] text-accent uppercase">
            <svg aria-hidden="true" width="7" height="7" viewBox="0 0 8 8" fill="none" className="text-accent">
              <path fill="currentColor" d="M3.5 0h1v8h-1z" />
              <path fill="currentColor" d="M8 3.5v1H0v-1z" />
            </svg>
            <span>HERO SEQUENCE</span>
          </div>
          <p className="text-[length:var(--text-small)] [font-family:var(--font-body)] font-medium text-foreground/80">
            Midnight-Blue Bugatti Chiron Studio
          </p>
        </div>

        <div className="hidden text-[length:var(--text-label)] [font-family:var(--font-label)] tracking-[var(--label-tracking)] uppercase text-foreground/40 sm:block">
          <span>01 // CINEMATIC AUTOMOTIVE</span>
        </div>
      </div>
    </section>
  );
}

