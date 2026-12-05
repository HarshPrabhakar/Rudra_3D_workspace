import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { ContactShadows,Environment,OrbitControls } from '@react-three/drei'
import { DroneModel } from './DroneModel'
export function DroneScene(){return <Canvas camera={{position:[5,4,7],fov:38}} dpr={[1,1.75]}><color attach="background" args={['#e9ece6']}/><ambientLight intensity={1.1}/><directionalLight position={[5,8,5]} intensity={2.2} castShadow/><Suspense fallback={null}><Environment preset="studio"/><DroneModel/><ContactShadows position={[0,-.85,0]} opacity={.28} scale={8} blur={2.5}/></Suspense><OrbitControls makeDefault target={[0,0,0]} minDistance={3} maxDistance={12} enableDamping/></Canvas>}
