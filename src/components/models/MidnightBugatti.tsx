import * as THREE from "three";
import { arch, extrudeProfile, finishes, useParts } from "@/components/kit/codeModel";
import Wheels from "@/components/models/Wheels";

type MidnightBugattiProps = {
  color?: string;
  headlightsOn?: boolean;
};

const LENGTH = 4.6;
const WIDTH = 1.98;
const WHEEL_R = 0.36;
const WHEEL_X = 1.42;
const ARCH = WHEEL_R + 0.08;
const TRACK = WIDTH - 0.22;

const bodyShape = () => {
  const s = new THREE.Shape();
  s.moveTo(-2.28, 0.22);
  s.lineTo(-WHEEL_X - ARCH, 0.18);
  arch(s, -WHEEL_X, WHEEL_R, ARCH);
  s.lineTo(WHEEL_X - ARCH, 0.16);
  arch(s, WHEEL_X, WHEEL_R, ARCH);
  s.lineTo(2.15, 0.18);
  s.quadraticCurveTo(2.35, 0.22, 2.32, 0.35);
  s.quadraticCurveTo(2.18, 0.54, 1.78, 0.68);
  s.quadraticCurveTo(1.35, 0.88, 0.82, 0.82);
  s.lineTo(0.55, 0.8);
  s.lineTo(-0.95, 0.84);
  s.quadraticCurveTo(-1.4, 0.94, -1.9, 0.88);
  s.lineTo(-2.25, 0.82);
  s.lineTo(-2.32, 0.72);
  s.quadraticCurveTo(-2.34, 0.42, -2.28, 0.22);
  return s;
};

const canopyShape = () => {
  const s = new THREE.Shape();
  s.moveTo(0.72, 0.68);
  s.quadraticCurveTo(0.15, 1.05, -0.3, 1.12);
  s.lineTo(-0.75, 1.12);
  s.quadraticCurveTo(-1.38, 1.02, -1.75, 0.72);
  s.lineTo(0.72, 0.68);
  return s;
};

const cLineShape = () => {
  const s = new THREE.Shape();
  s.moveTo(0.5, 0.85);
  s.quadraticCurveTo(-0.1, 1.1, -0.8, 1.05);
  s.quadraticCurveTo(-1.4, 0.95, -1.5, 0.4);
  s.quadraticCurveTo(-1.4, 0.22, -0.6, 0.22);
  s.lineTo(0.2, 0.22);
  s.quadraticCurveTo(0.6, 0.4, 0.5, 0.85);
  return s;
};

export default function MidnightBugatti({ color = "#0a182e", headlightsOn = true }: MidnightBugattiProps) {
  const f = useParts(() => {
    const base = finishes(color);
    const customPaint = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(color),
      metalness: 0.88,
      roughness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      name: "paint",
    });

    const headlightMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#ffffff"),
      emissive: new THREE.Color(headlightsOn ? "#e0f2fe" : "#444444"),
      emissiveIntensity: headlightsOn ? 3.5 : 0,
      roughness: 0.1,
      metalness: 0.9,
      name: "light",
    });

    const taillightMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#ff0022"),
      emissive: new THREE.Color("#ff0022"),
      emissiveIntensity: 4.0,
      roughness: 0.2,
      name: "signal",
    });

    const chromeMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#e2e8f0"),
      metalness: 0.95,
      roughness: 0.08,
      name: "chrome",
    });

    return {
      ...base,
      paint: customPaint,
      light: headlightMat,
      signal: taillightMat,
      chrome: chromeMat,
    };
  }, [color, headlightsOn]);

  const g = useParts(
    () => ({
      body: extrudeProfile(bodyShape(), WIDTH - 0.08, 0.05),
      canopy: extrudeProfile(canopyShape(), WIDTH - 0.48, 0.08),
      cLine: extrudeProfile(cLineShape(), 0.04, 0.01),
      box: new THREE.BoxGeometry(1, 1, 1),
      horseshoe: new THREE.CylinderGeometry(0.22, 0.22, 0.08, 32, 1, false, 0, Math.PI),
      quadLed: new THREE.BoxGeometry(0.06, 0.05, 0.06),
    }),
    [],
  );

  return (
    <group name="bugatti-chiron">
      <group name="part-body">
        <mesh name="body" geometry={g.body} material={f.paint} />
        <mesh name="canopy" geometry={g.canopy} material={f.glass} />
        <mesh
          name="underbody"
          geometry={g.box}
          material={f.trim}
          position={[0, 0.22, 0]}
          scale={[LENGTH - 0.5, 0.1, WIDTH - 0.28]}
        />

        <mesh
          name="splitter"
          geometry={g.box}
          material={f.trim}
          position={[2.22, 0.18, 0]}
          scale={[0.34, 0.04, WIDTH - 0.2]}
        />

        <group position={[2.28, 0.42, 0]} rotation-z={Math.PI / 2} rotation-y={Math.PI / 2}>
          <mesh geometry={g.horseshoe} material={f.chrome} scale={[1.2, 0.3, 1.2]} />
          <mesh geometry={g.box} material={f.trim} position={[0, 0, -0.02]} scale={[0.42, 0.05, 0.42]} />
        </group>

        <mesh
          name="diffuser"
          geometry={g.box}
          material={f.trim}
          position={[-2.24, 0.26, 0]}
          scale={[0.22, 0.14, WIDTH - 0.4]}
        />
        <mesh
          name="exhaust"
          geometry={g.box}
          material={f.chrome}
          position={[-2.32, 0.3, 0]}
          scale={[0.08, 0.06, 0.32]}
        />

        <mesh
          name="taillight-bar"
          geometry={g.box}
          material={f.signal}
          position={[-2.33, 0.65, 0]}
          scale={[0.04, 0.04, WIDTH - 0.36]}
        />

        <mesh
          name="spoiler"
          geometry={g.box}
          material={f.paint}
          position={[-2.12, 0.98, 0]}
          scale={[0.38, 0.03, WIDTH - 0.18]}
        />

        {[1, -1].map((side) => (
          <group key={side}>
            <group position={[2.1, 0.54, side * 0.62]} rotation-y={side * 0.18} rotation-z={-0.35}>
              <mesh geometry={g.box} material={f.trim} scale={[0.36, 0.08, 0.28]} />
              {[-0.1, -0.03, 0.04, 0.11].map((offset, i) => (
                <mesh
                  key={i}
                  geometry={g.quadLed}
                  material={f.light}
                  position={[0.04, 0.01, offset * side]}
                />
              ))}
            </group>

            <mesh
              geometry={g.cLine}
              material={f.chrome}
              position={[-0.1, 0.1, side * (WIDTH / 2 + 0.01)]}
              scale={[1.1, 0.7, 1]}
            />

            <mesh
              name="intake"
              geometry={g.box}
              material={f.trim}
              position={[-0.45, 0.5, side * (WIDTH / 2 - 0.02)]}
              scale={[0.65, 0.22, 0.06]}
            />

            <mesh
              name="mirror"
              geometry={g.box}
              material={f.paint}
              position={[0.55, 0.92, side * 1.02]}
              scale={[0.16, 0.08, 0.22]}
            />

            <mesh
              name="spoiler-post"
              geometry={g.box}
              material={f.trim}
              position={[-2.06, 0.91, side * 0.52]}
              scale={[0.06, 0.14, 0.04]}
            />
          </group>
        ))}
      </group>

      <Wheels wheelbase={WHEEL_X * 2} track={TRACK} radius={WHEEL_R} spokes={7} finishes={f} />
    </group>
  );
}
