import type { Avatar } from '../../../shared/avatar.ts'
import { Ball, type Paints } from './Accessories.tsx'

const sides = [-1, 1]
const pink = '#ff187b'
const lemon = '#fff731'
type Kit = { avatar: Avatar; paints: Paints }

function Neon({ color = pink }: { color?: string }) {
  return <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.65} roughness={0.24} />
}

// Dmuchany gadżet imprezowy z błyszczącym szwem i złotą obręczą.
function Inflatable({ paints: p }: { paints: Paints }) {
  return (
    <group>
      <mesh position-y={0.23}>
        <capsuleGeometry args={[0.124, 0.27, 6, 18]} />
        <meshStandardMaterial color="#ff72b1" roughness={0.17} />
      </mesh>
      <Ball position-y={0.405} scale={[0.15, 0.143, 0.15]}>
        <meshStandardMaterial color={pink} roughness={0.16} />
      </Ball>
      <mesh position-y={0.354} rotation-x={Math.PI / 2}>
        <torusGeometry args={[0.134, 0.022, 8, 24]} />
        <Neon />
      </mesh>
      {sides.map((side) => (
        <Ball key={side} radius={0.137} position={[side * 0.109, 0.019, 0.018]}>
          <meshStandardMaterial color="#ff519a" roughness={0.25} />
        </Ball>
      ))}
      <mesh material={p.gold} position-y={0.125} rotation-x={Math.PI / 2}>
        <torusGeometry args={[0.132, 0.026, 8, 24]} />
      </mesh>
      <Ball
        material={p.white}
        position={[-0.054, 0.451, 0.128]}
        rotation-z={-0.42}
        scale={[0.022, 0.043, 0.012]}
      />
    </group>
  )
}

export function PartyHat({ avatar: a, paints: p }: Kit) {
  const hat = a.spicyHat
  if (hat === 'Król pał')
    return (
      <group position-y={0.37}>
        <mesh material={p.gold}>
          <cylinderGeometry args={[0.47, 0.44, 0.14, 32]} />
        </mesh>
        {[-2, -1, 0, 1, 2].map((i) => (
          <group
            key={i}
            position={[Math.sin(i * 0.72) * 0.4, 0.109, Math.cos(i * 0.72) * 0.4]}
            rotation-z={-i * 0.25}
            scale={i === 0 ? 0.81 : 0.59}
          >
            <Inflatable paints={p} />
          </group>
        ))}
      </group>
    )
  if (hat === 'Złoty korek')
    return (
      <group position-y={0.39} rotation-z={-0.14}>
        <mesh material={p.dark}>
          <cylinderGeometry args={[0.375, 0.42, 0.12, 32]} />
        </mesh>
        <mesh material={p.gold} position-y={0.12}>
          <cylinderGeometry args={[0.1, 0.12, 0.19, 24]} />
        </mesh>
        <mesh material={p.gold} position-y={0.36}>
          <cylinderGeometry args={[0.055, 0.245, 0.31, 28]} />
        </mesh>
        <mesh material={p.gold} position-y={0.155}>
          <cylinderGeometry args={[0.245, 0.105, 0.1, 28]} />
        </mesh>
        <Ball material={p.gold} radius={0.058} position-y={0.504} />
        <mesh position-z={0.407}>
          <octahedronGeometry args={[0.113]} />
          <Neon />
        </mesh>
      </group>
    )
  if (hat === 'Dupna czapka')
    return (
      <group position-y={0.49}>
        {sides.map((s) => (
          <Ball key={s} position-x={s * 0.21} scale={[0.286, 0.319, 0.389]} rotation-z={s * 0.18}>
            <meshStandardMaterial color="#ff865b" />
          </Ball>
        ))}
        <mesh position-y={0.112}>
          <cylinderGeometry args={[0.503, 0.481, 0.114, 32]} />
          <Neon />
        </mesh>
        <mesh position={[0, -0.02, 0.37]}>
          <cylinderGeometry args={[0.133, 0.021, 0.231, 3]} />
          <Neon />
        </mesh>
      </group>
    )
  if (hat === 'Kocica' || hat === 'Diablica' || hat === 'Czereśnie')
    return (
      <group>
        <mesh material={p.dark} rotation-x={0.26}>
          <torusGeometry args={[0.502, 0.039, 8, 28, Math.PI]} />
        </mesh>
        {sides.map((s) => (
          <group key={s} position={[s * 0.316, 0.441, 0.135]} rotation-z={-s * 0.33}>
            {hat === 'Kocica' ? (
              <>
                <mesh material={p.dark} position-y={0.122}>
                  <coneGeometry args={[0.218, 0.46, 4]} />
                </mesh>
                <mesh position={[0, 0.116, 0.105]}>
                  <coneGeometry args={[0.126, 0.31, 4]} />
                  <Neon />
                </mesh>
                <mesh material={p.gold} position={[s * 0.143, 0.073, 0.105]}>
                  <torusGeometry args={[0.057, 0.015, 8, 18]} />
                </mesh>
              </>
            ) : hat === 'Diablica' ? (
              <>
                <mesh rotation-z={s * 0.13} position-y={0.12}>
                  <cylinderGeometry args={[0.099, 0.159, 0.32, 20]} />
                  <meshStandardMaterial color="#db0934" />
                </mesh>
                <mesh rotation-z={s * 0.7} position={[-s * 0.119, 0.365, 0]}>
                  <coneGeometry args={[0.108, 0.313, 20]} />
                  <meshStandardMaterial color="#ff1538" />
                </mesh>
                {[0, 0.083, 0.166].map((y) => (
                  <mesh key={y} material={p.gold} position-y={y} rotation-x={1.57}>
                    <torusGeometry args={[0.154 - y * 0.16, 0.014, 8, 24]} />
                  </mesh>
                ))}
              </>
            ) : (
              <>
                <mesh position={[-s * 0.206, 0.256, 0]} rotation-z={s * 0.89}>
                  <capsuleGeometry args={[0.026, 0.52]} />
                  <meshStandardMaterial color="#70ec51" />
                </mesh>
                <Cherry />
              </>
            )}
          </group>
        ))}
      </group>
    )
  if (a.spicyHat === 'Stanik na łbie')
    return (
      <group position-y={0.34} rotation-z={-0.09}>
        <mesh material={p.dark} rotation-x={Math.PI / 2}>
          <torusGeometry args={[0.424, 0.049, 8, 36]} />
        </mesh>
        {sides.map((side) => (
          <group key={side} position={[0.231 * side, 0.128, 0.165]} rotation-z={-side * 0.19}>
            <mesh material={p.dark} rotation-x={0.55} position={[0.035 * side, 0.157, -0.062]} scale-x={0.66}>
              <torusGeometry args={[0.217, 0.023, 8, 28]} />
            </mesh>
            <Ball scale={[0.248, 0.224, 0.278]}>
              <meshStandardMaterial color="#ff188a" roughness={0.25} />
            </Ball>
            <mesh material={p.dark} rotation-x={1.3} position-y={-0.07} scale-y={1.1}>
              <torusGeometry args={[0.234, 0.018, 8, 28]} />
            </mesh>
            {[-2, -1, 0, 1, 2].map((i) => (
              <Ball
                key={i}
                material={p.white}
                radius={0.023}
                position={[0.218 * Math.sin(i * 0.46), 0.015, 0.269 * Math.cos(i * 0.46)]}
              />
            ))}
            <Ball
              material={p.dark}
              position={[-side * 0.148, -0.074, 0.284]}
              scale={[0.097, 0.055, 0.03]}
              rotation-z={side * 0.4}
            />
          </group>
        ))}
        <Ball material={p.gold} radius={0.053} position={[0, 0.04, 0.46]} />
      </group>
    )
  if (a.spicyHat === 'Gumka XXL')
    return (
      <group position-y={0.28} rotation-z={-0.12}>
        <mesh>
          <cylinderGeometry args={[0.414, 0.485, 0.36, 32]} />
          <meshStandardMaterial color="#ffbc27" roughness={0.17} />
        </mesh>
        <Ball scale={[0.418, 0.358, 0.418]} position-y={0.142}>
          <meshStandardMaterial color="#ffbc27" roughness={0.17} />
        </Ball>
        <Ball position-y={0.55} scale={[0.104, 0.157, 0.104]}>
          <meshStandardMaterial color="#ffbc27" roughness={0.17} />
        </Ball>
        <mesh rotation-x={Math.PI / 2} position-y={-0.12}>
          <torusGeometry args={[0.48, 0.076, 10, 36]} />
          <Neon color={lemon} />
        </mesh>
        <group position={[0, 0.094, 0.445]}>
          <mesh material={p.dark}>
            <boxGeometry args={[0.505, 0.202, 0.045]} />
          </mesh>
          {[-0.153, 0].map((x) =>
            sides.map((side) => (
              <mesh key={x + side} position={[x, 0, 0.028]} rotation-z={side * 0.64}>
                <boxGeometry args={[0.034, 0.169, 0.017]} />
                <Neon color={lemon} />
              </mesh>
            )),
          )}
          <mesh position={[0.109, 0, 0.028]}>
            <boxGeometry args={[0.036, 0.143, 0.017]} />
            <Neon color={lemon} />
          </mesh>
          <mesh position={[0.155, -0.053, 0.028]}>
            <boxGeometry args={[0.113, 0.037, 0.017]} />
            <Neon color={lemon} />
          </mesh>
        </group>
      </group>
    )
  return (
    <group>
      <mesh position={[0, 0.24, 0]} rotation-x={1.45}>
        <torusGeometry args={[0.423, 0.053, 8, 32]} />
        <Neon />
      </mesh>
      {a.spicyHat === 'Dwie pały' ? (
        sides.map((side) => (
          <group key={side} position={[side * 0.317, 0.376, 0.085]} rotation-z={-side * 0.52} scale={0.86}>
            <Inflatable paints={p} />
          </group>
        ))
      ) : (
        <group position={[0, 0.456, 0.27]} rotation={[0.3, 0, -0.17]}>
          <Inflatable paints={p} />
        </group>
      )}
    </group>
  )
}

export function Belt({ paints: p }: { paints: Paints }) {
  return (
    <group position-y={0.62}>
      <mesh material={p.dark}>
        <cylinderGeometry args={[0.421, 0.428, 0.137, 32]} />
      </mesh>
      {sides.map((side) => (
        <Ball key={side} material={p.gold} position={[side * 0.268, 0, 0.33]} radius={0.038} />
      ))}
      <group position={[0, 0, 0.43]} rotation={[1.25, 0.44, 0]} scale={0.93}>
        <Inflatable paints={p} />
      </group>
    </group>
  )
}

export function PartyFace({ avatar: a, paints: p }: Kit) {
  const item = a.spicyFace
  if (item === 'Bez maski') return null
  if (item === 'Usta XXL')
    return (
      <group position={[0, -0.2, 0.478]}>
        <Ball material={p.dark} scale={[0.24, 0.081, 0.074]} />
        {sides.map((s) => (
          <Ball
            key={s}
            position={[s * 0.119, 0.065, 0.037]}
            rotation-z={-s * 0.28}
            scale={[0.178, 0.086, 0.093]}
          >
            <meshStandardMaterial color="#f60146" roughness={0.12} />
          </Ball>
        ))}
        <Ball position={[0, -0.051, 0.045]} scale={[0.266, 0.087, 0.104]}>
          <meshStandardMaterial color="#fe1551" roughness={0.12} />
        </Ball>
        <Ball material={p.white} position={[-0.098, -0.042, 0.142]} scale={[0.062, 0.014, 0.009]} />
      </group>
    )
  if (item === 'Byczek')
    return (
      <group position={[0, -0.133, 0.563]}>
        <mesh material={p.gold}>
          <torusGeometry args={[0.141, 0.033, 10, 32]} />
        </mesh>
        {sides.map((s) => (
          <Ball key={s} material={p.gold} radius={0.042} position={[s * 0.081, 0.107, 0]} />
        ))}
        <mesh position-y={-0.18}>
          <octahedronGeometry args={[0.074]} />
          <Neon />
        </mesh>
      </group>
    )
  if (item === 'Wąs 18+')
    return sides.map((s) => (
      <group key={s} position={[s * 0.093, -0.126, 0.525]} rotation-z={-s * 1.74} scale={0.65}>
        <Inflatable paints={p} />
      </group>
    ))
  if (item === 'Piksele')
    return (
      <group position={[0, 0.099, 0.532]}>
        {Array.from({ length: 48 }, (_, i) => (
          <mesh key={i} position={[((i % 12) - 5.5) * 0.084, (Math.floor(i / 12) - 1.5) * 0.084, 0]}>
            <boxGeometry args={[0.085, 0.085, 0.066]} />
            <meshStandardMaterial
              color={
                ['#34133c', '#ff397c', '#ffc3a0', '#883760', '#ffe4c5'][(i * 7 + Math.floor(i / 3) * 3) % 5]
              }
            />
          </mesh>
        ))}
      </group>
    )
  if (item === 'Kocia maska' || item === 'Wiśniowe')
    return (
      <group position={[0, 0.098, 0.534]}>
        <mesh material={p.dark}>
          <boxGeometry args={[0.142, 0.052, 0.044]} />
        </mesh>
        {sides.map((s) => (
          <group key={s} position-x={s * 0.214}>
            {item === 'Wiśniowe' ? (
              <>
                <Cherry />
                <mesh position={[-s * 0.091, 0.194, 0]} rotation-z={s * 0.6}>
                  <capsuleGeometry args={[0.018, 0.325]} />
                  <meshStandardMaterial color="#65e628" />
                </mesh>
              </>
            ) : (
              <>
                <mesh material={p.dark} rotation-z={s * 0.35} scale={[1.28, 0.82, 1]}>
                  <torusGeometry args={[0.147, 0.075, 10, 32]} />
                </mesh>
                <mesh position-z={0.069} rotation-z={s * 0.35} scale={[1.28, 0.82, 1]}>
                  <torusGeometry args={[0.148, 0.015, 8, 32]} />
                  <Neon />
                </mesh>
                {[-1, 0, 1].map((i) => (
                  <mesh
                    key={i}
                    material={p.dark}
                    position={[s * 0.23, -0.163 + i * 0.052, 0]}
                    rotation-z={i * s * 0.28}
                  >
                    <boxGeometry args={[0.309, 0.014, 0.018]} />
                  </mesh>
                ))}
              </>
            )}
          </group>
        ))}
      </group>
    )
  if (item === 'Maska BDSM')
    return (
      <group>
        <Ball scale={[0.507, 0.49, 0.462]}>
          <meshStandardMaterial color="#171326" roughness={0.23} />
        </Ball>
        {sides.map((side) => (
          <group key={side}>
            <mesh material={p.dark} position={[side * 0.159, 0.1, 0.408]} scale-y={1.09}>
              <torusGeometry args={[0.151, 0.03, 8, 28]} />
            </mesh>
            <mesh position={[side * 0.16, 0.1, 0.433]} scale-y={1.09}>
              <torusGeometry args={[0.155, 0.012, 8, 28]} />
              <Neon />
            </mesh>
            <Ball material={p.gold} radius={0.039} position={[side * 0.391, -0.071, 0.296]} />
          </group>
        ))}
        <group position={[0, -0.177, 0.436]}>
          <mesh material={p.dark}>
            <boxGeometry args={[0.485, 0.118, 0.06]} />
          </mesh>
          {Array.from({ length: 13 }, (_, i) => (
            <mesh key={i} material={p.white} position={[(i - 6) * 0.033, i % 2 ? 0.013 : -0.013, 0.034]}>
              <boxGeometry args={[0.021, 0.063, 0.016]} />
            </mesh>
          ))}
          <mesh material={p.gold} position={[0.205, -0.051, 0.064]}>
            <torusGeometry args={[0.067, 0.02, 8, 20]} />
          </mesh>
        </group>
      </group>
    )
  if (item === 'Ślepa randka')
    return (
      <group position-y={0.11} rotation-z={-0.06}>
        <mesh scale-z={1.095}>
          <cylinderGeometry args={[0.513, 0.522, 0.318, 40]} />
          <meshStandardMaterial color="#c50736" roughness={0.29} />
        </mesh>
        {sides.map((side) => (
          <group key={side}>
            <mesh rotation-x={Math.PI / 2} position-y={side * 0.15} scale-y={1.1} material={p.gold}>
              <torusGeometry args={[0.518, 0.012, 8, 36]} />
            </mesh>
            <Ball
              position={[-0.586, 0.103 * side, 0.1]}
              scale={[0.144, 0.079, 0.073]}
              rotation-z={-side * 0.63}
            >
              <meshStandardMaterial color="#f50945" roughness={0.25} />
            </Ball>
            <Ball
              position={[-0.544 + side * 0.069, -0.238, 0.093]}
              scale={[0.046, 0.214, 0.035]}
              rotation-z={side * 0.24}
            >
              <meshStandardMaterial color="#c50736" />
            </Ball>
          </group>
        ))}
        <Ball material={p.gold} radius={0.066} position={[-0.505, 0, 0.124]} />
      </group>
    )
  if (item === 'Knebel')
    return (
      <group position-y={-0.168}>
        <mesh material={p.dark} scale-z={0.93}>
          <cylinderGeometry args={[0.475, 0.45, 0.108, 32]} />
        </mesh>
        {sides.map((side) => (
          <mesh key={side} material={p.gold} position={[side * 0.185, 0, 0.42]}>
            <torusGeometry args={[0.065, 0.017, 8, 20]} />
          </mesh>
        ))}
        <Ball radius={0.157} position-z={0.489}>
          <meshStandardMaterial color="#fb092d" roughness={0.14} />
        </Ball>
        <Ball radius={0.027} position={[-0.058, 0.076, 0.616]} material={p.white} />
        {[-1, 0, 1].map((i) => (
          <Ball
            key={i}
            radius={0.017}
            position={[i * 0.055, -0.021, 0.64 - 0.009 * Math.abs(i)]}
            material={p.dark}
          />
        ))}
      </group>
    )
  return (
    <group position={[0, 0.097, 0.534]}>
      <mesh material={p.dark}>
        <boxGeometry args={[0.87, 0.055, 0.046]} />
      </mesh>
      {sides.map((side) => (
        <mesh key={side} material={p.dark} position={[side * 0.453, 0, -0.245]} rotation-y={-side * 0.16}>
          <boxGeometry args={[0.049, 0.063, 0.548]} />
        </mesh>
      ))}
      {item === 'XXX' ? (
        <group>
          <mesh material={p.dark}>
            <boxGeometry args={[0.918, 0.302, 0.068]} />
          </mesh>
          {[-1, 0, 1].map((i) =>
            sides.map((side) => (
              <mesh key={i * 3 + side} rotation-z={side * 0.686} position={[i * 0.288, 0, 0.045]}>
                <capsuleGeometry args={[0.032, 0.249, 4, 8]} />
                <Neon color={i === 0 ? lemon : pink} />
              </mesh>
            )),
          )}
        </group>
      ) : (
        sides.map((side) => (
          <group key={side} position-x={side * 0.219}>
            <mesh material={p.gold}>
              <torusGeometry args={[0.205, 0.027, 8, 28]} />
            </mesh>
            {item === '69' ? (
              <group rotation-z={side === 1 ? Math.PI : 0}>
                <Ball scale={[0.204, 0.204, 0.045]} material={p.dark} />
                <mesh position={[0, -0.048, 0.052]}>
                  <torusGeometry args={[0.091, 0.026, 8, 24]} />
                  <Neon />
                </mesh>
                <mesh rotation-z={1.31} position={[0.032, 0.011, 0.052]}>
                  <torusGeometry args={[0.125, 0.026, 8, 24, 1.52]} />
                  <Neon />
                </mesh>
              </group>
            ) : (
              <group>
                <Ball radius={0.203}>
                  <meshStandardMaterial color="#ffb28e" roughness={0.3} />
                </Ball>
                <Ball position-z={0.183} scale={[0.093, 0.093, 0.038]}>
                  <meshStandardMaterial color="#ff6c92" />
                </Ball>
                <Ball position-z={0.228} radius={0.042}>
                  <meshStandardMaterial color="#ec2c69" />
                </Ball>
                <mesh material={p.gold} position={[0, -0.059, 0.237]}>
                  <torusGeometry args={[0.062, 0.013, 8, 20]} />
                </mesh>
              </group>
            )}
          </group>
        ))
      )}
    </group>
  )
}

function Cherry() {
  return (
    <group>
      <Ball radius={0.206}>
        <meshStandardMaterial color="#d40532" roughness={0.15} />
      </Ball>
      <Ball scale={[0.039, 0.061, 0.014]} position={[-0.085, 0.087, 0.164]} rotation-z={-0.52}>
        <meshStandardMaterial color="white" />
      </Ball>
    </group>
  )
}

export function PartyBody({ avatar: a, paints: p }: Kit) {
  switch (a.spicy) {
    case 'Gorset':
      return (
        <group position-y={0.908}>
          <mesh material={p.dark}>
            <cylinderGeometry args={[0.425, 0.415, 0.558, 32]} />
          </mesh>
          {[-0.265, 0.265].map((y) => (
            <mesh key={y} position-y={y} rotation-x={Math.PI / 2}>
              <torusGeometry args={[0.427, 0.024, 8, 32]} />
              <Neon />
            </mesh>
          ))}
          {sides.map((side) => (
            <group key={side}>
              <mesh material={p.gold} position={[side * 0.138, 0, 0.402]}>
                <boxGeometry args={[0.025, 0.527, 0.032]} />
              </mesh>
              {[-1, 0, 1].map((i) => (
                <mesh key={i} position={[0, i * 0.16, 0.444]} rotation-z={side * 1.08}>
                  <boxGeometry args={[0.027, 0.307, 0.023]} />
                  <Neon />
                </mesh>
              ))}
            </group>
          ))}
        </group>
      )
    case 'Mankini':
      return (
        <group>
          {sides.map((side) => (
            <mesh key={side} position={[side * 0.169, 0.956, 0.409]} rotation-z={-side * 0.382}>
              <capsuleGeometry args={[0.059, 0.895, 4, 10]} />
              <Neon color="#98ff14" />
            </mesh>
          ))}
          <mesh position={[0, 0.595, 0.43]}>
            <cylinderGeometry args={[0.168, 0.069, 0.254, 18]} />
            <Neon color="#98ff14" />
          </mesh>
          <Ball material={p.gold} position={[0, 0.721, 0.59]} radius={0.047} />
        </group>
      )
    case 'Frędzelki':
      return sides.map((s) => (
        <group key={s} position={[s * 0.222, 1.031, 0.422]}>
          <Ball material={p.gold} scale={[0.143, 0.143, 0.055]} />
          <Ball position-z={0.057} radius={0.077}>
            <Neon />
          </Ball>
          {[-2, -1, 0, 1, 2].map((i) => (
            <mesh key={i} position={[i * 0.036, -0.196, 0.083]} rotation-z={i * 0.152}>
              <capsuleGeometry args={[0.018, 0.28, 4, 8]} />
              <Neon color={i % 2 ? lemon : pink} />
            </mesh>
          ))}
        </group>
      ))
    case 'Pas cnoty':
      return (
        <group position-y={0.659}>
          <mesh material={p.dark}>
            <cylinderGeometry args={[0.45, 0.46, 0.161, 32]} />
          </mesh>
          <mesh material={p.gold} position={[0, 0.065, 0.475]}>
            <torusGeometry args={[0.126, 0.031, 8, 24]} />
          </mesh>
          <mesh material={p.gold} position={[0, -0.093, 0.486]}>
            <boxGeometry args={[0.345, 0.235, 0.093]} />
          </mesh>
          <Ball material={p.dark} radius={0.048} position={[0, -0.065, 0.532]} />
          <mesh material={p.dark} position={[0, -0.127, 0.534]}>
            <boxGeometry args={[0.043, 0.089, 0.017]} />
          </mesh>
        </group>
      )
    case 'Taśma X':
      return sides.map((s) => (
        <group key={s} position={[s * 0.214, 1.009, 0.407]}>
          {sides.map((i) => (
            <mesh key={i} rotation-z={i * 0.79} position-z={i * 0.019}>
              <boxGeometry args={[0.094, 0.405, 0.032]} />
              <meshStandardMaterial color={i === 1 ? '#161123' : '#ff187b'} />
            </mesh>
          ))}
        </group>
      ))
    default:
      return null
  }
}

export function PartyPole({ avatar: a, paints: p }: Kit) {
  switch (a.spicyProp) {
    case 'Rurka VIP':
      return (
        <group position={[0.578, 1.19, 0.233]} rotation-z={-0.073}>
          <mesh material={p.gold}>
            <cylinderGeometry args={[0.044, 0.044, 2.38, 20]} />
          </mesh>
          {[-1.16, 1.16].map((y) => (
            <mesh key={y} material={p.gold} position-y={y}>
              <cylinderGeometry args={[0.161, 0.171, 0.075, 24]} />
            </mesh>
          ))}
          <mesh rotation-z={0.44} position-y={0.29}>
            <torusGeometry args={[0.15, 0.038, 8, 24]} />
            <Neon />
          </mesh>
          <mesh rotation-z={-0.46} position={[0.133, 0.176, 0]}>
            <boxGeometry args={[0.068, 0.357, 0.053]} />
            <Neon />
          </mesh>
        </group>
      )
    default:
      return null
  }
}

export function HandProp({ avatar: a, paints: p }: Kit) {
  if (a.spicyProp === 'Bez rekwizytu' || a.spicyProp === 'Rurka VIP') return null
  return (
    <group position={[-0.038, -0.52, 0.083]} rotation={[0.4, 0, 0.105]}>
      <Prop avatar={a} paints={p} />
    </group>
  )
}

function Prop({ avatar: a, paints: p }: Kit) {
  switch (a.spicyProp) {
    case 'Pejcz':
      return (
        <group rotation-z={-0.08}>
          <mesh material={p.dark}>
            <capsuleGeometry args={[0.052, 0.417]} />
          </mesh>
          {[-0.183, 0.175].map((y) => (
            <mesh key={y} material={p.gold} position-y={y}>
              <cylinderGeometry args={[0.061, 0.061, 0.039, 14]} />
            </mesh>
          ))}
          {[-2, -1, 0, 1, 2].map((i) => (
            <mesh key={i} rotation-z={i * 0.151} position={[i * 0.048, 0.532, 0]}>
              <capsuleGeometry args={[0.025, 0.616 - 0.04 * Math.abs(i), 4, 8]} />
              <meshStandardMaterial color={i % 2 ? pink : '#180e2f'} />
            </mesh>
          ))}
        </group>
      )

    case 'Szampan':
      return (
        <group>
          <mesh>
            <cylinderGeometry args={[0.127, 0.127, 0.534, 20]} />
            <meshStandardMaterial color="#057d50" roughness={0.15} />
          </mesh>
          <mesh material={p.gold} position-y={0.35}>
            <cylinderGeometry args={[0.06, 0.13, 0.19, 20]} />
          </mesh>
          <mesh material={p.gold} position-y={0.536}>
            <cylinderGeometry args={[0.056, 0.058, 0.235, 20]} />
          </mesh>
          <mesh position-y={0.106}>
            <cylinderGeometry args={[0.131, 0.131, 0.161, 20]} />
            <Neon />
          </mesh>
          {[-1, 0, 1].map((i) => (
            <group key={i} position={[i * 0.085, 0.814, 0]} rotation-z={-i * 0.48}>
              <Ball material={p.white} scale={[0.028, 0.168, 0.026]} />
              <Ball material={p.gold} radius={0.047} position-y={0.226} />
            </group>
          ))}
        </group>
      )
    case 'Gumka w folii':
      return (
        <group position-y={0.246} rotation-z={-0.17}>
          <mesh>
            <boxGeometry args={[0.529, 0.535, 0.054]} />
            <meshStandardMaterial color="#7641ff" metalness={0.55} roughness={0.22} />
          </mesh>
          <mesh position-z={0.033} material={p.gold}>
            <torusGeometry args={[0.175, 0.032, 10, 26]} />
          </mesh>
          <Ball scale={[0.14, 0.14, 0.037]} position-z={0.035}>
            <Neon />
          </Ball>
          {sides.map((s) => (
            <mesh key={s} position-y={s * 0.244} material={p.gold}>
              <boxGeometry args={[0.537, 0.023, 0.064]} />
            </mesh>
          ))}
        </group>
      )
  }
  return (
    <group>
      <mesh material={p.dark}>
        <capsuleGeometry args={[0.066, 0.464, 5, 14]} />
      </mesh>
      {[-0.225, 0.224].map((y) => (
        <mesh key={y} material={p.gold} position-y={y}>
          <cylinderGeometry args={[0.082, 0.082, 0.062, 16]} />
        </mesh>
      ))}
      <PropTop avatar={a} paints={p} />
    </group>
  )
}

function PropTop({ avatar: a, paints: p }: Kit) {
  switch (a.spicyProp) {
    case 'Kutasomiecz':
      return (
        <group position-y={0.327}>
          <group scale={[1.065, 1.44, 1.065]}>
            <Inflatable paints={p} />
          </group>
          <mesh rotation-z={1.571} material={p.gold} position-y={-0.098}>
            <capsuleGeometry args={[0.049, 0.56, 4, 14]} />
          </mesh>
          <mesh position={[0, -0.091, 0.127]}>
            <octahedronGeometry args={[0.097]} />
            <Neon color="#53feff" />
          </mesh>
        </group>
      )
    case 'Wibromikrofon':
      return (
        <group position-y={0.47}>
          <mesh>
            <capsuleGeometry args={[0.112, 0.431, 6, 16]} />
            <Neon />
          </mesh>
          <Ball material={p.white} radius={0.039} position={[0, -0.087, 0.097]} />
          <Ball material={p.dark} radius={0.199} position-y={0.312} />
          {[-1, 0, 1].map((i) => (
            <mesh key={i} position-y={0.312 + i * 0.069} rotation-x={1.57} material={p.gold}>
              <torusGeometry args={[i ? 0.184 : 0.2, 0.016, 8, 24]} />
            </mesh>
          ))}
        </group>
      )
    case 'Trójząb XXX':
      return (
        <group position-y={0.452}>
          <mesh rotation-z={1.57} material={p.gold}>
            <capsuleGeometry args={[0.04, 0.488, 4, 12]} />
          </mesh>
          {[-1, 0, 1].map((i) => (
            <group key={i} position={[i * 0.225, 0, 0]}>
              <mesh material={p.gold} position-y={0.145}>
                <cylinderGeometry args={[0.037, 0.037, 0.339, 12]} />
              </mesh>
              <group position-y={i ? 0.215 : 0.313} scale={0.492}>
                <Inflatable paints={p} />
              </group>
            </group>
          ))}
        </group>
      )
    case 'Korek XL':
      return (
        <group position-y={0.49}>
          <mesh material={p.gold} position-y={-0.166}>
            <cylinderGeometry args={[0.091, 0.208, 0.172, 24]} />
          </mesh>
          <mesh position-y={0.183}>
            <cylinderGeometry args={[0.038, 0.213, 0.359, 24]} />
            <Neon />
          </mesh>
          <mesh position-y={-0.049}>
            <cylinderGeometry args={[0.213, 0.089, 0.111, 24]} />
            <Neon />
          </mesh>
          <Ball radius={0.043} position-y={0.359}>
            <Neon />
          </Ball>
          <mesh material={p.gold} rotation-x={1.57}>
            <torusGeometry args={[0.211, 0.018, 8, 24]} />
          </mesh>
        </group>
      )
    case 'Klapsownica':
      return (
        <group position-y={0.493}>
          <Ball scale={[0.194, 0.342, 0.052]} material={p.dark} />
          <Ball scale={[0.16, 0.292, 0.034]} position-z={0.036}>
            <Neon />
          </Ball>
          {[-1, 0, 1].map((i) => (
            <Ball key={i} radius={0.044} position={[0, i * 0.135, 0.065]} material={p.dark} />
          ))}
        </group>
      )
    case 'Kula miłości':
      return (
        <group position-y={0.547}>
          <mesh>
            <icosahedronGeometry args={[0.322, 1]} />
            <meshStandardMaterial color="#a82ae6" flatShading roughness={0.26} />
          </mesh>
          {sides.map((s) => (
            <Ball
              key={s}
              position={[s * 0.068, 0.017, 0.302]}
              scale={[0.104, 0.167, 0.046]}
              rotation-z={-s * 0.689}
            >
              <Neon />
            </Ball>
          ))}
          <mesh material={p.gold} rotation-x={1.32}>
            <torusGeometry args={[0.357, 0.019, 8, 32]} />
          </mesh>
        </group>
      )
    case 'Różdżka G':
      return (
        <group position-y={0.606}>
          <mesh material={p.gold} position-y={-0.254}>
            <cylinderGeometry args={[0.029, 0.03, 0.277, 12]} />
          </mesh>
          <mesh rotation-z={0.44}>
            <torusGeometry args={[0.214, 0.049, 10, 32, 5.845]} />
            <Neon color={lemon} />
          </mesh>
          <mesh position={[0.114, -0.01, 0]}>
            <boxGeometry args={[0.216, 0.082, 0.078]} />
            <Neon color={lemon} />
          </mesh>
          <Ball radius={0.081} position={[-0.159, 0.172, 0]}>
            <Neon />
          </Ball>
        </group>
      )
    case 'Lizak 69':
      return (
        <group position-y={0.546}>
          <Ball scale={[0.314, 0.314, 0.085]}>
            <Neon />
          </Ball>
          <mesh material={p.white} position-z={0.043}>
            <torusGeometry args={[0.273, 0.024, 8, 32]} />
          </mesh>
          {sides.map((s) => (
            <group key={s} position={[s * 0.108, 0, 0.098]} rotation-z={s === 1 ? Math.PI : 0}>
              <mesh position-y={-0.054} material={p.dark}>
                <torusGeometry args={[0.077, 0.021, 8, 24]} />
              </mesh>
              <mesh material={p.dark} position={[-0.038, 0.067, 0]} rotation-z={-0.409}>
                <capsuleGeometry args={[0.021, 0.17, 4, 10]} />
              </mesh>
            </group>
          ))}
        </group>
      )
    default:
      return null
  }
}
