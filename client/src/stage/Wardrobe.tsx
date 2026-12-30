import type { ThreeElements } from '@react-three/fiber'
import { PartyHat, PartyFace, PartyBody, PartyPole, HandProp, Belt } from './AfterDark.tsx'
import { Shape } from 'three'
import type { Avatar } from '../../../shared/avatar.ts'
import { Accessory, Ball, GEAR_CENTER, Hair, Moustache, type Paints } from './Accessories.tsx'

type Kit = { avatar: Avatar; paints: Paints }
const sides = [-1, 1]
const pink = '#ff2789'
const red = '#ec183e'

function Ring({ size, tube, children, ...props }: ThreeElements['mesh'] & { size: number; tube: number }) {
  return (
    <mesh {...props}>
      <torusGeometry args={[size, tube, 8, 28]} />
      {children}
    </mesh>
  )
}

function Band({
  radius,
  width,
  children,
  ...props
}: ThreeElements['mesh'] & { radius: number; width: number }) {
  return (
    <mesh {...props}>
      <cylinderGeometry args={[radius, radius, width, 28]} />
      {children}
    </mesh>
  )
}

export function Haircut({ avatar: a, paints: p }: Kit) {
  if (a.spicyFace === 'Maska BDSM') return null
  const high = a.spicyHat === 'Bez czapki' && ['Bez czapki', 'Rogi', 'Kokarda', 'Słuchawki'].includes(a.hat)
  const hair = p.hair
  if (a.hair === 'Łysinka') return null
  return (
    <group>
      <mesh material={hair} position={[0, 0.015, -0.035]} rotation-x={-0.65} scale={[1.04, 1, 1]}>
        <sphereGeometry args={[0.47, 24, 16, 0, Math.PI * 2, 1.53 * (high ? 0 : 0.57), high ? 1.53 : 0.66]} />
      </mesh>
      {a.hair === 'Kolce' && high && <Hair style="spikes" material={hair} />}
      {a.hair === 'Kok' && high && <Hair style="bun" material={hair} />}
      {a.hair === 'Loki' && (
        <group scale-y={high ? 1 : 0.65}>
          <Hair style="curls" material={hair} />
        </group>
      )}
      {a.hair === 'Afro' && (
        <group scale-y={high ? 1 : 0.58}>
          <Ball material={hair} position={[0, 0.25, -0.22]} radius={0.57} />
          {Array.from({ length: 14 }, (_, i) => {
            const angle = i * 0.27 - 1.76
            return (
              <Ball
                key={i}
                material={hair}
                position={[0.5 * Math.sin(angle), 0.19 + 0.43 * Math.cos(angle), 0.02]}
                radius={0.2}
              />
            )
          })}
        </group>
      )}
      {a.hair === 'Grzywka' &&
        sides.map((side) => (
          <Ball
            key={side}
            material={hair}
            position={[side * 0.21, 0.305, 0.29]}
            rotation-z={side * -0.42}
            scale={[0.285, 0.12, 0.12]}
          />
        ))}
      {(a.hair === 'Długie' || a.hair === 'Mullet') && (
        <group>
          <Ball material={hair} position={[0, -0.22, -0.33]} scale={[0.47, 0.68, 0.22]} />
          {a.hair === 'Mullet' && high && (
            <Ball material={hair} position={[0, 0.42, 0.13]} rotation-z={0.18} scale={[0.4, 0.19, 0.28]} />
          )}
          {sides.map((side) => (
            <Ball
              key={side}
              material={hair}
              position={[side * 0.43, -0.25, a.hair === 'Długie' ? 0.08 : -0.25]}
              scale={[0.12, 0.63, 0.17]}
            />
          ))}
        </group>
      )}
    </group>
  )
}

// Starsze akcesoria mają punkt obrotu w środku przedmiotu.
function Worn({ kind, paints }: Parameters<typeof Accessory>[0]) {
  return (
    <group position={GEAR_CENTER[kind]}>
      <Accessory kind={kind} paints={paints} />
    </group>
  )
}

export function Headwear({ avatar: a, paints: p }: Kit) {
  const hat = a.hat
  const headband = a.spicyHat === 'Wibroopaska' || a.spicyHat === 'Króliczek'
  if (headband)
    return (
      <group>
        <mesh material={p.dark} scale-y={1.04} rotation-x={0.28}>
          <torusGeometry args={[0.5, 0.038, 8, 24, Math.PI]} />
        </mesh>
        {a.spicyHat === 'Wibroopaska' ? (
          <group position={[0, 0.66, 0.12]} rotation-z={-0.26}>
            <mesh>
              <capsuleGeometry args={[0.095, 0.36, 6, 18]} />
              <meshStandardMaterial color={pink} roughness={0.25} />
            </mesh>
            <Band material={p.gold} radius={0.1} width={0.034} position-y={-0.09} />
            <Ball material={p.white} position={[0, -0.02, 0.094]} radius={0.026} />
            {[0.08, 0.13, 0.18].map((y) => (
              <Ring key={y} size={0.095} tube={0.009} position-y={y} rotation-x={Math.PI / 2}>
                <meshStandardMaterial color="#ff88cc" />
              </Ring>
            ))}
          </group>
        ) : (
          sides.map((side) => (
            <group key={side} position={[side * 0.23, 0.69, 0]} rotation-z={-side * 0.29}>
              <Ball material={p.white} scale={[0.13, 0.32, 0.07]} />
              <Ball position-z={0.035} scale={[0.084, 0.255, 0.05]}>
                <meshStandardMaterial color={pink} />
              </Ball>
            </group>
          ))
        )}
      </group>
    )
  if (a.spicyHat !== 'Bez czapki') return <PartyHat avatar={a} paints={p} />
  if (hat === 'Cylinder') return <Worn kind="cylinder" paints={p} />
  if (hat === 'Melonik') return <Worn kind="melonik" paints={p} />
  if (hat === 'Czapeczka') return <Worn kind="czapeczka" paints={p} />
  if (hat === 'Kokarda') return <Worn kind="kokarda" paints={p} />
  if (hat === 'Słuchawki') return <Worn kind="słuchawki" paints={p} />
  if (hat === 'Bez czapki') return null
  if (hat === 'Rogi')
    return sides.map((side) => (
      <group key={side} position={[0.34 * side, 0.38, 0.12]} rotation-z={-side * 0.36}>
        <mesh>
          <coneGeometry args={[0.13, 0.44, 16]} />
          <meshStandardMaterial color={red} />
        </mesh>
        <Band radius={0.13} width={0.052} material={p.gold} position-y={-0.16} />
      </group>
    ))
  if (hat === 'Mikołaj')
    return (
      <group>
        <mesh position={[0.08, 0.51, 0]} rotation-z={-0.34}>
          <coneGeometry args={[0.445, 0.57, 28]} />
          <meshStandardMaterial color={red} />
        </mesh>
        <Ring size={0.39} tube={0.084} rotation-x={Math.PI / 2} position-y={0.3} material={p.white} />
        <Ball material={p.white} radius={0.115} position={[0.21, 0.78, 0]} />
      </group>
    )
  if (hat === 'Sombrero')
    return (
      <group position-y={0.36} rotation-z={0.1}>
        <Band radius={0.76} width={0.052} material={p.gold} />
        <Ring size={0.74} tube={0.04} rotation-x={Math.PI / 2} material={p.party} />
        <mesh material={p.gold} position-y={0.17}>
          <cylinderGeometry args={[0.19, 0.39, 0.36, 24]} />
        </mesh>
        <Band radius={0.38} width={0.085} position-y={0.055} material={p.party} />
      </group>
    )
  if (hat === 'Gołąb')
    return (
      <group position={[0, 0.44, 0]}>
        <Ball scale={[0.29, 0.23, 0.4]}>
          <meshStandardMaterial color="#95a0bb" />
        </Ball>
        <Ball position={[0, 0.16, 0.22]} scale={[0.19, 0.24, 0.18]}>
          <meshStandardMaterial color="#288680" metalness={0.4} />
        </Ball>
        <Ball position={[0, 0.32, 0.245]} radius={0.194}>
          <meshStandardMaterial color="#54647a" />
        </Ball>
        {sides.map((side) => (
          <group key={side}>
            <Ball position={[side * 0.095, 0.36, 0.386]} material={p.white} radius={0.059} />
            <Ball position={[side * 0.095, 0.36, 0.435]} material={p.dark} radius={0.034} />
            <Ball position={[side * 0.226, 0.01, -0.05]} scale={[0.092, 0.155, 0.339]} material={p.dark} />
          </group>
        ))}
        <mesh position={[0, 0.28, 0.465]} material={p.gold} rotation-x={Math.PI / 2}>
          <coneGeometry args={[0.082, 0.18, 7]} />
        </mesh>
      </group>
    )
  if (hat === 'Disco')
    return (
      <group position-y={0.39}>
        <mesh>
          <icosahedronGeometry args={[0.43, 2]} />
          <meshStandardMaterial color="#9fb4ff" flatShading roughness={0.16} metalness={0.35} />
        </mesh>
        <Ring material={p.gold} size={0.42} tube={0.033} rotation-x={Math.PI / 2} />
        {sides.map((side) => (
          <group key={side} position={[side * 0.27, 0.2, 0.27]} rotation-z={0.2}>
            {[0, 1.57].map((angle) => (
              <Ball key={angle} rotation-z={angle} scale={[0.021, 0.115, 0.018]} material={p.white} />
            ))}
          </group>
        ))}
      </group>
    )
  if (hat === 'Rybak')
    return (
      <group position-y={0.34} rotation-z={0.08}>
        <mesh material={p.suit} position-y={0.13}>
          <cylinderGeometry args={[0.35, 0.43, 0.31, 28]} />
        </mesh>
        <mesh material={p.suit}>
          <cylinderGeometry args={[0.43, 0.59, 0.14, 28]} />
        </mesh>
        <Band material={p.white} width={0.05} radius={0.426} position-y={0.085} />
      </group>
    )
  if (hat === 'Punk')
    return (
      <group>
        {Array.from({ length: 7 }, (_, i) => (
          <mesh
            key={i}
            position={[0, 0.53 * Math.cos((i - 2) * 0.32), -0.53 * Math.sin((i - 2) * 0.32)]}
            rotation-x={-(i - 2) * 0.32}
          >
            <coneGeometry args={[0.116, 0.56, 10]} />
            <meshStandardMaterial color={pink} />
          </mesh>
        ))}
      </group>
    )
  const cap = hat === 'Kask' ? p.gold : p.suit
  return (
    <group position-y={0.3}>
      <mesh material={cap} scale-y={0.75}>
        <sphereGeometry args={[0.46, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
      </mesh>
      <Ball material={cap} scale={[0.42, 0.035, 0.31]} position={[0, 0.015, 0.32]} />
      {hat === 'Kask' ? (
        <Ball material={cap} scale={[0.072, 0.207, 0.417]} position-y={0.177} rotation-x={0.06} />
      ) : (
        <Ball material={p.white} position={[0, 0.16, 0.42]} scale={[0.1, 0.1, 0.022]} />
      )}
      {hat === 'Piwosz' &&
        sides.map((side) => (
          <group key={side} position={[side * 0.52, 0.045, 0]} rotation-z={side * -0.15}>
            <Band radius={0.118} width={0.39} material={p.gold} />
            <Band radius={0.12} width={0.17} material={p.white} />
            <Band radius={0.121} width={0.03} position-y={0.2} material={p.dark} />
            <Ring
              size={0.1}
              tube={0.018}
              material={p.white}
              position={[0, 0.23, 0.1]}
              rotation-y={Math.PI / 2}
            />
            <mesh material={p.white} position={[0, -0.04, 0.22]} rotation-x={-0.16}>
              <capsuleGeometry args={[0.017, 0.56]} />
            </mesh>
          </group>
        ))}
    </group>
  )
}

const heart = new Shape()
heart.moveTo(0, -0.14)
heart.bezierCurveTo(-0.4, 0.14, -0.08, 0.235, 0, 0.09)
heart.bezierCurveTo(0.08, 0.235, 0.4, 0.14, 0, -0.14)

export function FaceExtras({ avatar: a, paints: p }: Kit) {
  const glasses = a.glasses
  return (
    <group>
      <PartyFace avatar={a} paints={p} />
      {a.beard === 'Wąs Janusza' && <Moustache material={p.hair} />}
      {a.beard === 'Kozia bródka' && (
        <Ball material={p.hair} scale={[0.11, 0.14, 0.065]} position={[0, -0.38, 0.235]} />
      )}
      {a.beard === 'Drwal' && (
        <group>
          <Moustache material={p.hair} />
          {Array.from({ length: 11 }, (_, i) => {
            const t = (i - 5) * 0.29
            return (
              <Ball
                key={i}
                material={p.hair}
                radius={0.123}
                position={[Math.sin(t) * 0.345, -0.1 - Math.cos(t) * 0.31, 0.265]}
              />
            )
          })}
        </group>
      )}
      {glasses === 'Gwiazdy' && <Worn kind="gwiazdki" paints={p} />}
      {glasses === '2027' && <Worn kind="okulary 2027" paints={p} />}
      {['Kujon', 'Ciemne', 'Serca'].includes(glasses) && (
        <group position={[0, 0.1, 0.512]}>
          <mesh material={p.dark}>
            <boxGeometry args={[0.11, 0.036, 0.03]} />
          </mesh>
          {sides.map((side) => (
            <group key={side} position-x={side * 0.19}>
              {glasses === 'Serca' ? (
                <mesh>
                  <extrudeGeometry args={[heart, { depth: 0.025, bevelEnabled: false }]} />
                  <meshStandardMaterial color={red} />
                </mesh>
              ) : (
                <group>
                  <Ring material={p.dark} size={0.171} tube={0.023} />
                  {glasses === 'Ciemne' && <Ball material={p.dark} scale={[0.168, 0.168, 0.03]} />}
                  <Ball
                    material={p.white}
                    scale={[0.018, 0.05, 0.01]}
                    position={[-0.077, 0.05, 0.03]}
                    rotation-z={-0.45}
                  />
                </group>
              )}
              <mesh material={p.dark} position={[side * 0.215, 0, -0.25]} rotation-y={-side * 0.24}>
                <boxGeometry args={[0.04, 0.04, 0.55]} />
              </mesh>
            </group>
          ))}
        </group>
      )}
      {a.neck === 'Kolczyki' &&
        sides.map((side) => (
          <Ring key={side} material={p.gold} position={[side * 0.51, -0.16, 0]} size={0.092} tube={0.021} />
        ))}
      {a.neck === 'Aureola' && (
        <Ring size={0.44} tube={0.034} material={p.gold} position-y={0.7} rotation-x={1.39} />
      )}
    </group>
  )
}

export function Costume({ avatar: a, paints: p }: Kit) {
  const outfit = a.outfit
  return (
    <group>
      {outfit === 'Garnitur' &&
        sides.map((side) => (
          <mesh key={side} material={p.dark} position={[side * 0.15, 1.09, 0.295]} rotation-z={-side * 0.38}>
            <boxGeometry args={[0.075, 0.39, 0.038]} />
          </mesh>
        ))}
      {outfit === 'Dres' && (
        <group>
          {[-1, 0, 1].map((i) => (
            <mesh key={i} material={p.white} position={[i * 0.055, 0.92, 0.316]}>
              <boxGeometry args={[0.025, 0.55, 0.02]} />
            </mesh>
          ))}
          <Band material={p.dark} position-y={0.67} radius={0.37} width={0.09} scale-z={0.86} />
        </group>
      )}
      {outfit === 'Koszulka' && (
        <group>
          <Ring material={p.white} position={[0, 0.92, 0.32]} size={0.14} tube={0.033} />
          <Ball material={p.gold} position={[0, 0.92, 0.33]} radius={0.075} />
          {sides.map((side) => (
            <mesh key={side} material={p.white} position={[side * 0.24, 0.93, 0.239]} rotation-y={side * 0.7}>
              <boxGeometry args={[0.065, 0.53, 0.03]} />
            </mesh>
          ))}
        </group>
      )}
      {outfit === 'Bluza' && (
        <group>
          <Ring size={0.37} tube={0.124} material={p.suit} position={[0, 1.28, -0.05]} rotation-x={1.35} />
          <Ball material={p.suit} position={[0, 0.77, 0.3]} scale={[0.22, 0.12, 0.06]} />
          {sides.map((side) => (
            <mesh key={side} material={p.white} position={[side * 0.1, 1.1, 0.34]} rotation-z={side * 0.14}>
              <capsuleGeometry args={[0.017, 0.32]} />
            </mesh>
          ))}
        </group>
      )}
      {outfit === 'Podkoszulek' && <Ball material={p.white} position-y={0.92} scale={[0.385, 0.56, 0.37]} />}
      {outfit === 'Futro' &&
        Array.from({ length: 16 }, (_, i) => (
          <Ball
            key={i}
            position={[Math.sin(i * 0.393) * 0.41, 1.18 + 0.07 * Math.sin(i * 2), Math.cos(i * 0.393) * 0.34]}
            radius={0.15}
          >
            <meshStandardMaterial color={i % 2 ? '#ff8bcb' : pink} />
          </Ball>
        ))}
      {outfit === 'Banan' && (
        <group>
          <Ball material={p.gold} position={[0, 0.86, 0]} scale={[0.425, 0.68, 0.39]} />
          {sides.map((side) => (
            <Ball
              key={side}
              material={p.gold}
              position={[side * 0.455, 1.16, 0.12]}
              scale={[0.135, 0.51, 0.16]}
              rotation-z={side * -0.5}
            />
          ))}
          <mesh material={p.dark} position-y={0.27}>
            <cylinderGeometry args={[0.14, 0.08, 0.12]} />
          </mesh>
          <Ball material={p.white} position={[0, 0.85, 0.39]} scale={[0.14, 0.09, 0.02]} rotation-z={0.5} />
        </group>
      )}
      {outfit === 'Sukienka' && (
        <group>
          <mesh material={p.suit} position-y={0.63}>
            <cylinderGeometry args={[0.31, 0.59, 0.56, 24]} />
          </mesh>
          <Ring size={0.58} tube={0.034} rotation-x={Math.PI / 2} position-y={0.36} material={p.gold} />
          <Band material={p.gold} position-y={0.82} radius={0.377} width={0.08} />
        </group>
      )}
      {a.neck === 'Skrzydła' &&
        sides.map((side) => (
          <group key={side} position={[side * 0.3, 1, -0.32]}>
            {[0, 1, 2, 3].map((i) => (
              <Ball
                key={i}
                material={p.white}
                position={[side * (0.36 - i * 0.05), 0.38 - i * 0.16, 0]}
                rotation-z={-side * (0.74 + i * 0.13)}
                scale={[0.127, 0.54 - i * 0.045, 0.08]}
              />
            ))}
          </group>
        ))}
      {a.neck === 'Mucha' && (
        <group position-y={1.29} position-z={0.38}>
          <Accessory kind="mucha" paints={p} />
        </group>
      )}
      {a.neck === 'Boa' && (
        <group position-y={1.29}>
          <Accessory kind="boa" paints={p} />
        </group>
      )}
      {a.neck === 'Krawat' && (
        <group position={[0, 1.08, 0.39]}>
          <Ball material={p.party} radius={0.08} position-y={0.19} />
          <mesh material={p.party} scale={[0.095, 0.26, 0.045]}>
            <octahedronGeometry />
          </mesh>
        </group>
      )}
      {a.neck === 'Łańcuch' && (
        <group position={[0, 1.25, 0.045]}>
          {Array.from({ length: 17 }, (_, i) => {
            const t = (i - 8) * 0.16
            return (
              <Ring
                key={i}
                material={p.gold}
                size={0.058}
                tube={0.019}
                position={[Math.sin(t) * 0.38, -0.28 * Math.cos(t), Math.cos(t) * 0.346]}
                rotation={[0, t + (i % 2) * 0.88, 0]}
              />
            )
          })}
          <Band
            material={p.gold}
            radius={0.117}
            width={0.045}
            position={[0, -0.394, 0.4]}
            rotation-x={Math.PI / 2}
          />
          <mesh material={p.white} position={[0, -0.394, 0.437]}>
            <octahedronGeometry args={[0.068]} />
          </mesh>
        </group>
      )}
      <PartyPole avatar={a} paints={p} />
      <PartyBody avatar={a} paints={p} />
      {a.spicy === 'Strap-on' && <Belt paints={p} />}
      {a.spicy === 'Stringi' && (
        <group position-y={0.639}>
          <Band radius={0.431} width={0.06}>
            <meshStandardMaterial color={pink} />
          </Band>
          {sides.map((side) => (
            <group key={side} position-z={side * 0.428}>
              <mesh position-y={-0.123}>
                <cylinderGeometry args={[side === 1 ? 0.206 : 0.039, 0.034, 0.263, 16]} />
                <meshStandardMaterial color={pink} />
              </mesh>
              <Ball material={p.gold} radius={0.046} position-z={side * (side === 1 ? 0.212 : 0.056)} />
            </group>
          ))}
        </group>
      )}
      {a.spicy === 'Stanik XXL' &&
        sides.map((side) => (
          <group key={side} position={[side * 0.193, 1.03, 0.34]}>
            <mesh position-y={0.15} rotation-z={-side * 0.22}>
              <boxGeometry args={[0.043, 0.35, 0.037]} />
              <meshStandardMaterial color={pink} />
            </mesh>
            <Ball scale={[0.204, 0.17, 0.18]}>
              <meshStandardMaterial color={pink} />
            </Ball>
            <Ring material={p.dark} size={0.185} tube={0.019} scale-y={0.87} />
            <Ball material={p.white} position={[0.04, 0.08, 0.15]} radius={0.026} />
          </group>
        ))}
      {a.spicy === 'Obroża' && (
        <group position-y={1.32}>
          <Band material={p.dark} radius={0.414} width={0.14} />
          <Ring material={p.gold} size={0.094} tube={0.025} position={[0, -0.08, 0.433]} />
          {sides.map((side) => (
            <Ball key={side} material={p.gold} position={[side * 0.22, 0, 0.36]} radius={0.039} />
          ))}
        </group>
      )}
      {a.spicy === 'Cenzura' && (
        <group position={[0, 0.54, 0.44]} rotation-z={0.09}>
          <mesh material={p.dark}>
            <boxGeometry args={[0.94, 0.245, 0.04]} />
          </mesh>
          {[-2, -1, 0, 1, 2].map((i) => (
            <group key={i} position={[i * 0.17, 0, 0.023]}>
              {[-0.8, 0.8].map((angle) => (
                <mesh key={angle} rotation-z={angle} material={p.white}>
                  <boxGeometry args={[0.036, 0.18, 0.022]} />
                </mesh>
              ))}
            </group>
          ))}
        </group>
      )}
      {a.spicy === 'Uprząż' && (
        <group>
          {sides.map((side) => (
            <mesh key={side} material={p.dark} rotation-z={side * 0.6} position={[0, 1.04, 0.37]}>
              <boxGeometry args={[0.087, 0.81, 0.03]} />
            </mesh>
          ))}
          <Ring material={p.gold} size={0.08} tube={0.023} position={[0, 1.04, 0.403]} />
          <Band material={p.dark} position-y={0.73} radius={0.39} width={0.11} />
        </group>
      )}
    </group>
  )
}

export function Sleeves({ avatar: a, paints: p, side }: Kit & { side: number }) {
  return (
    <group>
      {side === -1 && <HandProp avatar={a} paints={p} />}
      {a.limbs === 'Bicepsy' && <Ball material={p.suit} position-y={-0.18} scale={[0.2, 0.26, 0.21]} />}
      {a.limbs === 'Złoty zegarek' && side === -1 && (
        <group position-y={-0.39}>
          <Band radius={0.125} width={0.1} material={p.gold} />
          <Band radius={0.093} width={0.05} position-z={0.12} rotation-x={Math.PI / 2} material={p.dark} />
        </group>
      )}
      {a.spicy === 'Kajdanki' && (
        <group position-y={-0.37}>
          <Ring material={p.dark} size={0.145} tube={0.038} rotation-x={Math.PI / 2} />
          {Array.from({ length: 10 }, (_, i) => (
            <Ball
              key={i}
              position={[0.145 * Math.cos(i * 0.628), 0, 0.145 * Math.sin(i * 0.628)]}
              radius={0.073}
            >
              <meshStandardMaterial color={pink} />
            </Ball>
          ))}
          {[0, 1, 2].map((i) => (
            <Ring
              key={i}
              size={0.044}
              tube={0.012}
              material={p.gold}
              position={[side * (0.22 + i * 0.069), 0, 0]}
              rotation-x={i % 2}
            />
          ))}
        </group>
      )}
    </group>
  )
}
