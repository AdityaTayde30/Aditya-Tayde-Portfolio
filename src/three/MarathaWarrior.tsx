import { forwardRef, useImperativeHandle, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createWovenClothTexture } from './textures';

export interface WarriorAnimState {
  speed: number;
  maxWalkSpeed: number;
  isSprinting: boolean;
  isGrounded: boolean;
  moveDir: THREE.Vector3 | null;
}

export interface WarriorCustomization {
  turbanColor: string;
  armorStyle: 'steel' | 'brass' | 'iron';
  tunicColor: string;
  showCloak: boolean;
  showShield: boolean;
}

export const DEFAULT_WARRIOR_CUSTOMIZATION: WarriorCustomization = {
  turbanColor: '#e67619',
  armorStyle: 'steel',
  tunicColor: '#22252e',
  showCloak: true,
  showShield: true,
};

export interface MarathaWarriorHandle {
  group: THREE.Group;
  setAnimState: (state: WarriorAnimState) => void;
}

function lerpAngle(current: number, target: number, factor: number) {
  let diff = ((target - current + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return current + diff * factor;
}

export const MarathaWarrior = forwardRef<
  MarathaWarriorHandle,
  { customization?: WarriorCustomization }
>(({ customization = DEFAULT_WARRIOR_CUSTOMIZATION }, ref) => {
  const rootRef = useRef<THREE.Group>(null!);
  const hipsRef = useRef<THREE.Group>(null!);
  const torsoRef = useRef<THREE.Group>(null!);
  const headRef = useRef<THREE.Group>(null!);
  const leftArmRef = useRef<THREE.Group>(null!);
  const rightArmRef = useRef<THREE.Group>(null!);
  const leftLegRef = useRef<THREE.Group>(null!);
  const rightLegRef = useRef<THREE.Group>(null!);
  const sashRef = useRef<THREE.Group>(null!);

  const materials = useMemo(() => {
    const saffronTex = createWovenClothTexture(customization.turbanColor, true);
    const tunicTex = createWovenClothTexture(customization.tunicColor, false);
    const crimsonTex = createWovenClothTexture('#8c231c', true);
    const armorColor =
      customization.armorStyle === 'brass'
        ? '#c7973c'
        : customization.armorStyle === 'iron'
          ? '#343840'
          : '#6b727d';
    const armorMetal = customization.armorStyle === 'brass' ? 0.9 : 0.84;
    const armorRough = customization.armorStyle === 'iron' ? 0.38 : 0.27;

    return {
      skin: new THREE.MeshStandardMaterial({ color: '#bd835c', roughness: 0.62, metalness: 0.04 }),
      hair: new THREE.MeshStandardMaterial({ color: '#1b1614', roughness: 0.82 }),
      tunic: new THREE.MeshStandardMaterial({ map: tunicTex, roughness: 0.72, metalness: 0.06 }),
      saffronCloth: new THREE.MeshStandardMaterial({
        map: saffronTex,
        roughness: 0.68,
        metalness: 0.05,
        side: THREE.DoubleSide,
      }),
      kamarbandh: new THREE.MeshStandardMaterial({ map: crimsonTex, roughness: 0.64 }),
      steelArmor: new THREE.MeshStandardMaterial({ color: armorColor, roughness: armorRough, metalness: armorMetal }),
      darkIron: new THREE.MeshStandardMaterial({ color: '#272a30', roughness: 0.36, metalness: 0.78 }),
      brassGold: new THREE.MeshStandardMaterial({ color: '#dfb153', roughness: 0.24, metalness: 0.9 }),
      leatherBoot: new THREE.MeshStandardMaterial({ color: '#3b2416', roughness: 0.72, metalness: 0.08 }),
      dhoti: new THREE.MeshStandardMaterial({ color: '#d8ceb8', roughness: 0.82 }),
    };
  }, [customization.turbanColor, customization.armorStyle, customization.tunicColor]);

  const animStateRef = useRef<WarriorAnimState>({
    speed: 0,
    maxWalkSpeed: 6.2,
    isSprinting: false,
    isGrounded: true,
    moveDir: null,
  });

  const phaseRef = useRef(0);

  useImperativeHandle(ref, () => ({
    get group() {
      return rootRef.current;
    },
    setAnimState(next) {
      animStateRef.current = next;
    },
  }));

  useFrame((_, rawDt) => {
    const dt = Math.min(rawDt, 0.05);
    const root = rootRef.current;
    const hips = hipsRef.current;
    const torso = torsoRef.current;
    const head = headRef.current;
    const leftArm = leftArmRef.current;
    const rightArm = rightArmRef.current;
    const leftLeg = leftLegRef.current;
    const rightLeg = rightLegRef.current;
    const sash = sashRef.current;
    if (!root || !hips || !torso || !head || !leftArm || !rightArm || !leftLeg || !rightLeg || !sash)
      return;

    const { speed, maxWalkSpeed, isSprinting, isGrounded, moveDir } = animStateRef.current;

    if (moveDir && moveDir.lengthSq() > 0.001) {
      const targetYaw = Math.atan2(moveDir.x, moveDir.z);
      root.rotation.y = lerpAngle(root.rotation.y, targetYaw, Math.min(1, dt * 12));
    }

    const ratio = THREE.MathUtils.clamp(speed / maxWalkSpeed, 0, 1.8);
    const freq = isSprinting ? 12.2 : 8.4;

    if (!isGrounded) {
      leftLeg.rotation.x = THREE.MathUtils.lerp(leftLeg.rotation.x, 0.44, dt * 10);
      rightLeg.rotation.x = THREE.MathUtils.lerp(rightLeg.rotation.x, -0.34, dt * 10);
      leftArm.rotation.x = THREE.MathUtils.lerp(leftArm.rotation.x, -0.45, dt * 10);
      rightArm.rotation.x = THREE.MathUtils.lerp(rightArm.rotation.x, -0.58, dt * 10);
      torso.rotation.x = THREE.MathUtils.lerp(torso.rotation.x, 0.1, dt * 10);
      head.rotation.x = THREE.MathUtils.lerp(head.rotation.x, -0.06, dt * 10);
      sash.rotation.x = THREE.MathUtils.lerp(sash.rotation.x, 0.58, dt * 8);
      hips.position.y = THREE.MathUtils.lerp(hips.position.y, 0.88, dt * 10);
      return;
    }

    if (speed > 0.25) {
      phaseRef.current += dt * freq * Math.max(0.55, ratio * 0.78);
      const stride = Math.sin(phaseRef.current);
      const amp = isSprinting ? 0.74 : 0.48;

      leftLeg.rotation.x = stride * amp;
      rightLeg.rotation.x = -stride * amp;
      leftArm.rotation.x = -stride * amp * 0.55 - 0.1;
      rightArm.rotation.x = stride * amp * 0.55 - 0.1;

      torso.rotation.x = THREE.MathUtils.lerp(torso.rotation.x, isSprinting ? 0.18 : 0.08, dt * 10);
      torso.rotation.y = Math.cos(phaseRef.current) * 0.07;
      head.rotation.x = THREE.MathUtils.lerp(head.rotation.x, isSprinting ? -0.1 : -0.04, dt * 10);
      hips.position.y = 0.88 + Math.abs(Math.cos(phaseRef.current)) * (isSprinting ? 0.075 : 0.04);
      sash.rotation.x = THREE.MathUtils.lerp(
        sash.rotation.x,
        (isSprinting ? 0.62 : 0.34) + Math.sin(phaseRef.current * 2) * 0.07,
        dt * 10
      );
    } else {
      phaseRef.current += dt * 2.1;
      const breath = Math.sin(phaseRef.current);

      leftLeg.rotation.x = THREE.MathUtils.lerp(leftLeg.rotation.x, 0, dt * 10);
      rightLeg.rotation.x = THREE.MathUtils.lerp(rightLeg.rotation.x, 0, dt * 10);
      leftArm.rotation.x = THREE.MathUtils.lerp(leftArm.rotation.x, -0.06 + breath * 0.025, dt * 10);
      rightArm.rotation.x = THREE.MathUtils.lerp(rightArm.rotation.x, -0.06 - breath * 0.025, dt * 10);
      torso.rotation.x = THREE.MathUtils.lerp(torso.rotation.x, breath * 0.02, dt * 8);
      torso.rotation.y = THREE.MathUtils.lerp(torso.rotation.y, 0, dt * 8);
      head.rotation.x = THREE.MathUtils.lerp(head.rotation.x, breath * 0.018, dt * 6);
      hips.position.y = THREE.MathUtils.lerp(hips.position.y, 0.88 + breath * 0.012, dt * 8);
      sash.rotation.x = THREE.MathUtils.lerp(sash.rotation.x, 0.09 + breath * 0.035, dt * 8);
    }
  });

  return (
    <group ref={rootRef}>
      {/* Pelvis, Kamarbandh Belt & Flared Angarkha Lower Coat */}
      <group ref={hipsRef} position={[0, 0.88, 0]}>
        <mesh castShadow receiveShadow material={materials.kamarbandh}>
          <cylinderGeometry args={[0.215, 0.23, 0.19, 14]} />
        </mesh>
        {/* Embossed brass belt buckle & hip tassets */}
        <mesh position={[0, 0.01, 0.205]} castShadow material={materials.brassGold}>
          <boxGeometry args={[0.14, 0.11, 0.05]} />
        </mesh>
        {/* Pleated lower Maratha Angarkha flare */}
        <mesh position={[0, -0.19, 0]} castShadow receiveShadow material={materials.tunic}>
          <cylinderGeometry args={[0.23, 0.34, 0.34, 16]} />
        </mesh>
        {/* Gold hem trim */}
        <mesh position={[0, -0.35, 0]} castShadow material={materials.brassGold}>
          <cylinderGeometry args={[0.335, 0.345, 0.03, 16]} />
        </mesh>

        {/* Sculpted Upper Torso & Armor */}
        <group ref={torsoRef} position={[0, 0.11, 0]}>
          {/* Inner quilted Angarkha torso */}
          <mesh position={[0, 0.27, 0]} castShadow receiveShadow material={materials.tunic}>
            <cylinderGeometry args={[0.24, 0.205, 0.54, 14]} />
          </mesh>
          {/* Steel Char-aina cuirass breastplate & backplate */}
          <mesh position={[0, 0.29, 0.025]} castShadow receiveShadow material={materials.steelArmor}>
            <boxGeometry args={[0.41, 0.4, 0.29]} />
          </mesh>
          {/* Shoulder steel straps */}
          {[-0.14, 0.14].map((sx, idx) => (
            <mesh key={idx} position={[sx, 0.51, 0.01]} castShadow material={materials.brassGold}>
              <boxGeometry args={[0.075, 0.06, 0.28]} />
            </mesh>
          ))}
          {/* Central Surya-chakra brass chest medallion */}
          <mesh position={[0, 0.31, 0.18]} rotation={[Math.PI / 2, 0, 0]} castShadow material={materials.brassGold}>
            <cylinderGeometry args={[0.075, 0.085, 0.035, 16]} />
          </mesh>
          {/* Diagonal Saffron Uparna shawl across shoulder */}
          <mesh position={[0.14, 0.33, 0.01]} rotation={[0, 0, -0.38]} castShadow material={materials.saffronCloth}>
            <boxGeometry args={[0.13, 0.58, 0.34]} />
          </mesh>

          {/* Articulated Head & Saffron Maratha Pheta (Turban) */}
          <group ref={headRef} position={[0, 0.59, 0]}>
            {/* Neck & collar */}
            <mesh position={[0, 0.04, 0]} castShadow material={materials.skin}>
              <cylinderGeometry args={[0.085, 0.105, 0.13, 12]} />
            </mesh>
            {/* Sculpted Head (capsule for natural cranium + jaw) */}
            <mesh position={[0, 0.21, 0]} castShadow material={materials.skin}>
              <capsuleGeometry args={[0.125, 0.1, 8, 14]} />
            </mesh>
            {/* Eyes, eyebrows & traditional mustache */}
            <mesh position={[0, 0.24, 0.12]} material={materials.hair}>
              <boxGeometry args={[0.14, 0.02, 0.02]} />
            </mesh>
            <mesh position={[0, 0.165, 0.125]} material={materials.hair}>
              <boxGeometry args={[0.1, 0.022, 0.022]} />
            </mesh>
            {/* Crimson Kumkum Tilak */}
            <mesh position={[0, 0.275, 0.128]}>
              <boxGeometry args={[0.018, 0.042, 0.01]} />
              <meshStandardMaterial color="#b91c1c" roughness={0.6} />
            </mesh>

            {/* Traditional Wrapped Saffron Pheta (multi-layered folds) */}
            <mesh position={[0, 0.35, -0.01]} rotation={[0.1, 0, 0.05]} castShadow material={materials.saffronCloth}>
              <cylinderGeometry args={[0.205, 0.165, 0.16, 16]} />
            </mesh>
            <mesh position={[0.03, 0.4, 0.01]} rotation={[0.18, 0.35, -0.14]} castShadow material={materials.saffronCloth}>
              <torusGeometry args={[0.155, 0.052, 10, 20]} />
            </mesh>
            <mesh position={[-0.03, 0.38, -0.02]} rotation={[-0.12, -0.3, 0.15]} castShadow material={materials.saffronCloth}>
              <torusGeometry args={[0.148, 0.045, 10, 18]} />
            </mesh>
            {/* Gold Sirpech jewel crest + Kalgi plume */}
            <mesh position={[0, 0.42, 0.195]} castShadow material={materials.brassGold}>
              <coneGeometry args={[0.042, 0.12, 8]} />
            </mesh>
            {/* Flowing Pheta back ribbon (Shilma) */}
            <mesh position={[-0.13, 0.2, -0.17]} rotation={[0.24, 0.1, 0.16]} castShadow material={materials.saffronCloth}>
              <boxGeometry args={[0.085, 0.38, 0.022]} />
            </mesh>
          </group>

          {/* Layered Flowing Saffron Back Cape / Sash */}
          <group ref={sashRef} position={[0, 0.52, -0.18]} visible={customization.showCloak}>
            <mesh position={[0, -0.48, -0.02]} rotation={[0.07, 0, 0]} castShadow material={materials.saffronCloth}>
              <boxGeometry args={[0.42, 0.96, 0.024]} />
            </mesh>
          </group>

          {/* Left Arm + Pauldron + Ceremonial Maratha Dhal Shield */}
          <group ref={leftArmRef} position={[0.32, 0.46, 0]}>
            <mesh castShadow material={materials.steelArmor}>
              <sphereGeometry args={[0.125, 12, 12]} />
            </mesh>
            <mesh position={[0.02, -0.21, 0]} castShadow material={materials.tunic}>
              <capsuleGeometry args={[0.068, 0.28, 6, 10]} />
            </mesh>
            <mesh position={[0.02, -0.45, 0]} castShadow material={materials.skin}>
              <sphereGeometry args={[0.065, 10, 10]} />
            </mesh>
            {/* Detailed Round Maratha Dhal Shield with brass bosses */}
            {customization.showShield && (
              <group position={[0.12, -0.3, 0.04]} rotation={[0, Math.PI / 2, 0]}>
              <mesh rotation={[Math.PI / 2, 0, 0]} castShadow material={materials.darkIron}>
                <cylinderGeometry args={[0.29, 0.29, 0.04, 24]} />
              </mesh>
              <mesh rotation={[Math.PI / 2, 0, 0]} castShadow material={materials.brassGold}>
                <torusGeometry args={[0.28, 0.018, 8, 24]} />
              </mesh>
              <mesh position={[0, 0, 0.028]} rotation={[Math.PI / 2, 0, 0]} castShadow material={materials.brassGold}>
                <cylinderGeometry args={[0.07, 0.085, 0.03, 14]} />
              </mesh>
              {/* Four ornamental shield bosses */}
              {[
                [0.13, 0.13],
                [-0.13, 0.13],
                [0.13, -0.13],
                [-0.13, -0.13],
              ].map(([bx, by], i) => (
                <mesh key={i} position={[bx, by, 0.025]} castShadow material={materials.brassGold}>
                  <sphereGeometry args={[0.024, 8, 8]} />
                </mesh>
              ))}
              </group>
            )}
          </group>

          {/* Right Arm + Pauldron + Brass Vambrace Guard */}
          <group ref={rightArmRef} position={[-0.32, 0.46, 0]}>
            <mesh castShadow material={materials.steelArmor}>
              <sphereGeometry args={[0.125, 12, 12]} />
            </mesh>
            <mesh position={[-0.02, -0.21, 0]} castShadow material={materials.tunic}>
              <capsuleGeometry args={[0.068, 0.28, 6, 10]} />
            </mesh>
            <mesh position={[-0.02, -0.33, 0]} castShadow material={materials.brassGold}>
              <cylinderGeometry args={[0.075, 0.068, 0.2, 12]} />
            </mesh>
            <mesh position={[-0.02, -0.45, 0]} castShadow material={materials.skin}>
              <sphereGeometry args={[0.065, 10, 10]} />
            </mesh>
          </group>
        </group>

        {/* Left & Right Legs with Churidar + Maratha Leather Mojadi Boots */}
        <group ref={leftLegRef} position={[0.135, -0.1, 0]}>
          <mesh position={[0, -0.36, 0]} castShadow receiveShadow material={materials.dhoti}>
            <capsuleGeometry args={[0.078, 0.44, 6, 12]} />
          </mesh>
          <mesh position={[0, -0.66, 0]} castShadow material={materials.leatherBoot}>
            <cylinderGeometry args={[0.072, 0.065, 0.24, 12]} />
          </mesh>
          <mesh position={[0, -0.74, 0.06]} castShadow material={materials.leatherBoot}>
            <capsuleGeometry args={[0.068, 0.12, 6, 10]} />
          </mesh>
        </group>

        <group ref={rightLegRef} position={[-0.135, -0.1, 0]}>
          <mesh position={[0, -0.36, 0]} castShadow receiveShadow material={materials.dhoti}>
            <capsuleGeometry args={[0.078, 0.44, 6, 12]} />
          </mesh>
          <mesh position={[0, -0.66, 0]} castShadow material={materials.leatherBoot}>
            <cylinderGeometry args={[0.072, 0.065, 0.24, 12]} />
          </mesh>
          <mesh position={[0, -0.74, 0.06]} castShadow material={materials.leatherBoot}>
            <capsuleGeometry args={[0.068, 0.12, 6, 10]} />
          </mesh>
        </group>
      </group>
    </group>
  );
});
