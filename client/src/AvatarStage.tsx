import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useMemo, useRef, type RefObject } from 'react'
import type { Group } from 'three'
import { type Avatar, type Part } from '../../shared/avatar.ts'
import { Dude } from './stage/Dude.tsx'
import { lookOf } from './stage/looks.ts'

function Lights() {
  return (
    <>
      <hemisphereLight args={['#fff4fb', '#dfb7ff', 1.65]} />
      <directionalLight color="#fff4e3" position={[3, 5, 5]} intensity={2.25} />
      <directionalLight color="#56edff" position={[-3, 2, -2]} intensity={3.8} />
      <directionalLight color="#ff6fbe" position={[2, 1, -3]} intensity={3.3} />
    </>
  )
}

function Model({ avatar, rotation, dance }: { avatar: Avatar; rotation: RefObject<number>; dance: boolean }) {
  const group = useRef<Group>(null)
  const { width, height } = useThree((state) => state.viewport)
  const act = useMemo(
    () => (dance ? { kind: 'dance' as const, at: performance.now() } : undefined),
    [dance, avatar.dance],
  )
  useFrame((_, dt) => {
    const model = group.current!
    const ease = 1 - Math.exp(-12 * dt)
    model.rotation.y += (rotation.current - model.rotation.y) * ease
    const scale = Math.min(height / (dance ? 4.75 : 3.45), width / 2.85)
    model.scale.setScalar(model.scale.x + (scale - model.scale.x) * ease)
  })
  return (
    <group position-y={-height * 0.402} ref={group}>
      <Dude look={lookOf(0, avatar)} act={act} />
    </group>
  )
}

function FirstFrame({ onReady }: { onReady: (ready: boolean) => void }) {
  const count = useRef(0)
  useFrame(() => {
    if (++count.current === 3) onReady(true)
  })
  return null
}

export function AvatarStage(props: {
  onReady: (ready: boolean) => void
  avatar: Avatar
  rotation: RefObject<number>
  dance: boolean
}) {
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0, 6], fov: 34 }} gl={{ alpha: true, antialias: true }}>
      <Lights />
      <FirstFrame onReady={props.onReady} />
      <Model {...props} />
    </Canvas>
  )
}

// Jedno nieruchome płótno dla wszystkich próbek, zamiast kontekstu WebGL na każdy przycisk.
type Samples = { choices: Avatar[]; part: Part; columns: number }
function Samples({ choices, part, columns }: Samples) {
  const { width, height } = useThree((state) => state.viewport)
  const w = width / columns
  const h = height / Math.ceil(choices.length / columns)
  return choices.map((avatar, i) => {
    const x = ((i % columns) + 0.5) * w - width / 2
    const y = height / 2 - (Math.floor(i / columns) + 0.5) * h
    const pose =
      part === 'dance' ? { kind: 'dance' as const, at: performance.now() - 760 - i * 58 } : undefined
    return (
      <group
        key={i}
        position={[x, y - h * 0.18, 0]}
        scale={Math.min(w * 0.39, h * (pose ? 0.15 : 0.218))}
        rotation-y={-0.18}
      >
        <Dude look={lookOf(0, avatar)} act={pose} />
      </group>
    )
  })
}

export function Thumbnails({ part, choices, columns }: Samples) {
  return (
    <Canvas
      orthographic
      camera={{ position: [0, 0, 500], zoom: 1, far: 1000 }}
      gl={{ alpha: true, antialias: true }}
      dpr={[1, 1.35]}
      frameloop="demand"
    >
      <Lights />
      <Samples part={part} columns={columns} choices={choices} />
    </Canvas>
  )
}
