
import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, Box, Cylinder, MeshDistortMaterial, Float, Stars } from '@react-three/drei';

const Robot = (props) => {
    const headRef = useRef();
    const bodyRef = useRef();
    const [hovered, setHover] = useState(false);
    const [active, setActive] = useState(false);

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        if (headRef.current) {
            headRef.current.position.y = Math.sin(t * 2) * 0.1 + 1.5;
            headRef.current.rotation.y = Math.sin(t) * 0.2;
        }
        if (bodyRef.current) {
            bodyRef.current.rotation.y = Math.sin(t * 0.5) * 0.1;
        }
    });

    return (
        <group {...props}>
            <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                {/* Head */}
                <group ref={headRef} position={[0, 1.5, 0]}>
                    <Box args={[0.8, 0.6, 0.6]}>
                        <meshStandardMaterial color={hovered ? "#FF6584" : "#6C63FF"} />
                    </Box>
                    {/* Eyes */}
                    <Sphere args={[0.1, 16, 16]} position={[-0.2, 0.1, 0.31]}>
                        <meshStandardMaterial color="white" emissive="white" emissiveIntensity={0.5} />
                    </Sphere>
                    <Sphere args={[0.1, 16, 16]} position={[0.2, 0.1, 0.31]}>
                        <meshStandardMaterial color="white" emissive="white" emissiveIntensity={0.5} />
                    </Sphere>
                    {/* Antenna */}
                    <Cylinder args={[0.02, 0.02, 0.5]} position={[0, 0.4, 0]}>
                        <meshStandardMaterial color="#333" />
                    </Cylinder>
                    <Sphere args={[0.08]} position={[0, 0.7, 0]}>
                        <meshStandardMaterial color="red" emissive="red" emissiveIntensity={Math.sin(Date.now() / 200) > 0 ? 1 : 0.2} />
                    </Sphere>
                </group>

                {/* Body */}
                <group ref={bodyRef} position={[0, 0, 0]}
                    onPointerOver={() => setHover(true)}
                    onPointerOut={() => setHover(false)}
                    onClick={() => setActive(!active)}>
                    <Sphere args={[1, 32, 32]}>
                        <MeshDistortMaterial
                            color={active ? "#FF6584" : "#6C63FF"}
                            distort={0.3}
                            speed={2}
                            roughness={0.2}
                        />
                    </Sphere>
                </group>
            </Float>
        </group>
    );
};

const Scene = () => {
    return (
        <div className="scene-container">
            <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} />
                <pointLight position={[-10, -10, -10]} color="#FF6584" intensity={0.5} />

                <Robot position={[0, -0.5, 0]} />

                <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
                <OrbitControls enableZoom={false} enablePan={false} minPolarAngle={Math.PI / 2.5} maxPolarAngle={Math.PI / 1.5} />
            </Canvas>
        </div>
    );
};

export default Scene;
