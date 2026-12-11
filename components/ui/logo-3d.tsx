'use client';

import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
import { Suspense, useMemo, useRef } from 'react';
import * as THREE from 'three';

/**
 * The brand mark extruded from its own SVG paths and slowly rotated.
 * Desktop only: the caller gates this behind a pointer/width check and
 * loads it lazily, so phones never download three.js.
 */

const DEPTH = 26;
/* The mark is flat, so a full 360 spin turns it edge-on and it vanishes.
   Oscillating keeps the face readable while still showing the extrusion. */
const SWING_RADIANS = 0.38;
const SWING_SPEED = 0.7;

function ExtrudedMark({ src, color, zoom = 1, offsetY = 0 }: { src: string; color: string; zoom?: number; offsetY?: number }) {
    const data = useLoader(SVGLoader, src);
    const group = useRef<THREE.Group>(null);
    const elapsed = useRef(0);
    const { viewport } = useThree();

    // Build one extruded mesh per sub-path, centred on the origin.
    const { geometries, scale, offset } = useMemo(() => {
        const geos: THREE.ExtrudeGeometry[] = [];
        for (const path of data.paths) {
            for (const shape of SVGLoader.createShapes(path)) {
                geos.push(
                    new THREE.ExtrudeGeometry(shape, {
                        depth: DEPTH,
                        bevelEnabled: true,
                        bevelThickness: 4,
                        bevelSize: 3,
                        bevelSegments: 3,
                        curveSegments: 10,
                    })
                );
            }
        }

        // Fit the whole mark into roughly 2 world units and centre it.
        const box = new THREE.Box3();
        for (const g of geos) {
            g.computeBoundingBox();
            if (g.boundingBox) box.union(g.boundingBox);
        }
        const size = new THREE.Vector3();
        const centre = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(centre);
        const largest = Math.max(size.x, size.y) || 1;

        return {
            geometries: geos,
            scale: (2 / largest) * zoom,
            offset: centre,
        };
    }, [data, zoom]);

    useFrame((state, delta) => {
        if (!group.current) return;
        elapsed.current += delta;

        // Swing around Y, nudged by the pointer so it feels responsive.
        const pointerPull = state.pointer.x * 0.18;
        const targetY = Math.sin(elapsed.current * SWING_SPEED) * SWING_RADIANS + pointerPull;
        group.current.rotation.y += (targetY - group.current.rotation.y) * 0.08;

        const targetX = (state.pointer.y * viewport.height) / 48;
        group.current.rotation.x += (targetX - group.current.rotation.x) * 0.05;
    });

    return (
        <group ref={group} scale={scale} position={[0, offsetY, 0]} rotation={[0, 0, Math.PI]}>
            <group position={[-offset.x, -offset.y, -DEPTH / 2]}>
                {geometries.map((geometry, i) => (
                    <mesh key={i} geometry={geometry}>
                        <meshStandardMaterial
                            color={color}
                            metalness={0.35}
                            roughness={0.28}
                        />
                    </mesh>
                ))}
            </group>
        </group>
    );
}

export default function Logo3D({
    src,
    color = '#ffffff',
    accent = '#AC8CFF',
    zoom = 1,
    offsetY = 0,
    className,
}: {
    src: string;
    color?: string;
    accent?: string;
    zoom?: number;
    offsetY?: number;
    className?: string;
}) {
    return (
        <div className={className} aria-hidden="true">
            <Canvas
                camera={{ position: [0, 0, 4.2], fov: 45 }}
                dpr={[1, 1.75]}
                gl={{ antialias: true, alpha: true }}
                style={{ background: 'transparent' }}
            >
                <ambientLight intensity={0.55} />
                <directionalLight position={[4, 6, 8]} intensity={2.1} />
                {/* Accent rim light, so the violet reads on the edges */}
                <pointLight position={[-5, -2, 3]} intensity={38} color={accent} distance={18} />
                <pointLight position={[3, -4, -4]} intensity={20} color={accent} distance={16} />
                <Suspense fallback={null}>
                    <ExtrudedMark src={src} color={color} zoom={zoom} offsetY={offsetY} />
                </Suspense>
            </Canvas>
        </div>
    );
}
