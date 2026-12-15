import { useMemo } from "react";
import * as THREE from "three";
import { finishes, lathe, useParts } from "@/components/kit/codeModel";

type CitrusCanSetProps = {
  paintColor?: string;
  cobaltColor?: string;
  lemonColor?: string;
};

// Can lathe profile: bottom rim, body cylinder, top taper, top rim
const canProfile = (): [number, number][] => [
  [0.0, -0.75],
  [0.4, -0.75],
  [0.44, -0.73],
  [0.45, -0.68],
  [0.45, 0.62],
  [0.44, 0.68],
  [0.41, 0.72],
  [0.42, 0.75],
  [0.38, 0.75],
  [0.0, 0.74],
];

const DROP_COUNT = 28;

export default function CitrusCanSet({
  paintColor = "#eab308",
  cobaltColor = "#0f388a",
  lemonColor = "#facc15",
}: CitrusCanSetProps) {
  const f = useParts(() => {
    const base = finishes(paintColor);

    const cobaltPlinthMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(cobaltColor),
      metalness: 0.7,
      roughness: 0.15,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      name: "paint",
    });

    const canLabelMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(paintColor),
      metalness: 0.4,
      roughness: 0.25,
      clearcoat: 0.9,
      clearcoatRoughness: 0.1,
      name: "canLabel",
    });

    const silverCanMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#e2e8f0"),
      metalness: 0.95,
      roughness: 0.1,
      name: "chrome",
    });

    const dropletsMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#ffffff"),
      transmission: 0.9,
      opacity: 0.85,
      transparent: true,
      roughness: 0.04,
      ior: 1.33,
      clearcoat: 1.0,
      name: "glass",
    });

    const lemonRindMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(lemonColor),
      roughness: 0.4,
      metalness: 0.05,
      name: "lemonRind",
    });

    const lemonPulpMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#fef08a"),
      roughness: 0.2,
      transmission: 0.4,
      transparent: true,
      opacity: 0.9,
      name: "lemonPulp",
    });

    const warmBeamMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#fbbf24"),
      emissive: new THREE.Color("#f59e0b"),
      emissiveIntensity: 3.5,
      roughness: 0.2,
      name: "light",
    });

    return {
      ...base,
      cobaltPlinth: cobaltPlinthMat,
      canLabel: canLabelMat,
      silverCan: silverCanMat,
      droplets: dropletsMat,
      lemonRind: lemonRindMat,
      lemonPulp: lemonPulpMat,
      warmBeam: warmBeamMat,
    };
  }, [paintColor, cobaltColor, lemonColor]);

  const g = useParts(
    () => ({
      can: lathe(canProfile(), 64),
      label: new THREE.CylinderGeometry(0.452, 0.452, 1.25, 64, 1, true),
      plinth: new THREE.BoxGeometry(1.6, 0.6, 1.6),
      beam: new THREE.CylinderGeometry(1.2, 1.8, 4, 32, 1, true),
      lemonRind: new THREE.CylinderGeometry(0.35, 0.35, 0.18, 32, 1, false, 0, Math.PI * 0.65),
      lemonPulp: new THREE.CylinderGeometry(0.32, 0.32, 0.16, 32, 1, false, 0, Math.PI * 0.63),
      tab: new THREE.BoxGeometry(0.12, 0.02, 0.24),
      dropSmall: new THREE.SphereGeometry(0.025, 12, 12),
      dropMedium: new THREE.SphereGeometry(0.033, 12, 12),
      dropLarge: new THREE.SphereGeometry(0.041, 12, 12),
    }),
    [],
  );

  const dropPositions = useMemo(() => {
    const list: Array<{ pos: [number, number, number]; size: "small" | "medium" | "large" }> = [];
    for (let i = 0; i < DROP_COUNT; i++) {
      const angle = (i / DROP_COUNT) * Math.PI * 2 + (i % 3) * 0.2;
      const y = -0.5 + (i / DROP_COUNT) * 1.1;
      const r = 0.455;
      const mod = i % 3;
      const size = mod === 0 ? "small" : mod === 1 ? "medium" : "large";
      list.push({
        pos: [Math.cos(angle) * r, y, Math.sin(angle) * r],
        size,
      });
    }
    return list;
  }, []);

  return (
    <group name="citrus-can-set">
      {/* Warm Beam of Light in Background */}
      <group name="part-light" position={[0, 1.2, -1.8]} rotation-x={Math.PI * 0.15}>
        <mesh geometry={g.beam} material={f.warmBeam} />
      </group>

      {/* Cobalt Plinth */}
      <group name="part-plinth" position={[0, -0.6, 0]}>
        <mesh name="plinth" geometry={g.plinth} material={f.cobaltPlinth} />
      </group>

      {/* Stationary Citrus Can */}
      <group name="part-can" position={[0, 0.45, 0]}>
        {/* Can Body & Aluminum Rims */}
        <mesh name="can-body" geometry={g.can} material={f.silverCan} />
        {/* Can Label */}
        <mesh name="can-label" geometry={g.label} material={f.canLabel} position={[0, -0.02, 0]} />
        {/* Pull Tab */}
        <mesh name="can-tab" geometry={g.tab} material={f.silverCan} position={[0, 0.75, 0.12]} rotation-x={0.08} />

        {/* Condensation Droplets */}
        <group name="condensation">
          {dropPositions.map((drop, idx) => (
            <mesh
              key={idx}
              geometry={drop.size === "small" ? g.dropSmall : drop.size === "medium" ? g.dropMedium : g.dropLarge}
              material={f.droplets}
              position={drop.pos}
            />
          ))}
        </group>
      </group>

      {/* Lemon Wedge in Foreground */}
      <group name="part-lemon" position={[0.42, -0.22, 0.62]} rotation={[0.4, -0.3, 0.2]}>
        <mesh name="lemon-rind" geometry={g.lemonRind} material={f.lemonRind} />
        <mesh name="lemon-pulp" geometry={g.lemonPulp} material={f.lemonPulp} position={[0, 0, 0]} />
      </group>
    </group>
  );
}
