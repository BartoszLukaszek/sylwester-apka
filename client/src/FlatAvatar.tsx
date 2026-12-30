import { options, type Avatar } from '../../shared/avatar.ts'

export function FlatAvatar({ avatar: a }: { avatar: Avatar }) {
  const icon = <K extends keyof Avatar>(key: K, icons: string[]) =>
    icons[(options[key] as readonly string[]).indexOf(a[key])]
  const hat =
    icon('spicyHat', ['', '🍆', 'XXL', '🍆🍆', '💗', '🐰', '👙', '👑', '🔔', '🐱', '🍒', '😈', '🍑']) ||
    icon('hat', [
      '',
      '🎩',
      '👒',
      '🥳',
      '🎀',
      '🎧',
      '🧢',
      '⛑️',
      '👒',
      '🎅',
      '😈',
      '🍺',
      '🕊️',
      '🪩',
      '👒',
      '⚡',
    ])
  const face =
    icon('spicyFace', ['', '🤐', '🔴', '🍑', 'XXX', '69', '', '💋', '⭕', '🍆🍆', '🍒', '▟▚▙', '🎭']) ||
    icon('glasses', ['', '⭐️⭐️', '2027', '🕶️', '👓', '❤️❤️'])
  const addon =
    icon('spicy', ['', '🍆', '⛓️', '👙', '🩲', '🔒', 'XXX', '✖️', '🎀', '🎊', '🔐', '🩱', '✖✖']) ||
    icon('neck', ['', '🎀', '🪶', '🏅', '👔', '💎', '🪽', '😇'])
  const body = icon('outfit', ['👔', '|||', '●', '⌁', '🎽', '🧣', '🍌', '👗'])
  const hair = options.hair.indexOf(a.hair)
  return (
    <svg
      viewBox="0 0 160 220"
      height="100%"
      width="100%"
      textAnchor="middle"
      fontSize="24"
      style={{ fontFamily: 'system-ui' }}
      aria-hidden
    >
      <path
        d="M66 166v28h-7m35-28v28h7"
        stroke="#181330"
        strokeWidth="17"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M40 166q40-92 80 0" fill="none" stroke={a.color} strokeWidth="17" strokeLinecap="round" />
      <rect x="49" y="106" width="62" height="75" rx="26" fill={a.color} />
      <text x="80" y="165" fontSize="32" fill="#23132a">
        {body}
      </text>
      <text x="80" y="135" fill="#23132a">
        {addon}
      </text>
      <text x="116" y="172">
        {icon('limbs', ['', '🩴', '💪', '⌚'])}
      </text>
      {a.spicyProp !== 'Bez rekwizytu' && (
        <g transform="translate(33 147) rotate(-12)">
          {a.spicyProp === 'Kutasomiecz' ? (
            <>
              <rect x="-4" y="-35" width="8" height="62" rx="4" fill="#ffdb4d" />
              <rect x="-10" y="-84" width="20" height="59" rx="10" fill="#ff77b0" />
              <circle cy="-78" r="12" fill="#ff1778" />
              <path d="M-19 -25H19" stroke="#ffe244" strokeWidth="7" strokeLinecap="round" />
              <circle cx="-8" cy="-35" r="8" fill="#ff5597" />
              <circle cx="8" cy="-35" r="8" fill="#ff5597" />
            </>
          ) : (
            <>
              <path d="M0 19V-30" stroke="#ffc637" strokeWidth="6" strokeLinecap="round" />
              <text y="-20" fontSize="31">
                {icon('spicyProp', [
                  '',
                  '💃',
                  '➰',
                  '⚔️',
                  '🎤',
                  '🍭',
                  '🏓',
                  '🔱',
                  '🪄',
                  '🔔',
                  '💟',
                  '🍾',
                  '💗',
                ])}
              </text>
            </>
          )}
        </g>
      )}
      <circle cx="80" cy="79" r="44" fill={a.spicyFace === 'Maska BDSM' ? '#27223b' : a.skin} />
      {hair > 0 && (
        <g fill={a.hairColor}>
          {Array.from({ length: 7 }, (_, i) => (
            <circle
              key={i}
              cx={80 + 39 * Math.sin((i - 3) * 0.42)}
              cy={80 - 39 * Math.cos((i - 3) * 0.42)}
              r={hair === 4 ? 20 : hair + 6}
            />
          ))}
        </g>
      )}
      {[65, 95].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy="77" rx="15" ry={a.face === 'Śpioch' ? 3 : 17} fill="white" />
          <circle cx={x} cy="77" r="6" fill="#241834" />
        </g>
      ))}
      {a.face === 'Zdziwko' ? (
        <circle cx="80" cy="104" r="8" fill="#710947" />
      ) : (
        <path d="M67 100q13 20 26 0Z" fill="#710947" />
      )}
      {a.face === 'Zadziora' && <path d="M52 56l21 8m14 0l21-8" stroke="#291629" strokeWidth="5" />}
      {a.beard !== 'Gładko' && (
        <ellipse
          cx="80"
          cy={a.beard === 'Wąs Janusza' ? 98 : 115}
          rx={a.beard === 'Kozia bródka' ? 10 : 22}
          ry={a.beard === 'Drwal' ? 12 : 5}
          fill={a.hairColor}
        />
      )}
      <text
        x="80"
        y={['Knebel', 'Usta XXL', 'Byczek', 'Wąs 18+'].includes(a.spicyFace) ? 113 : 87}
        fill="#fc238c"
        fontSize="29"
      >
        {face}
      </text>
      {['Knebel', 'Usta XXL', 'Byczek', 'Wąs 18+'].includes(a.spicyFace) && (
        <text x="80" y="87" fill="#fc238c" fontSize="29">
          {icon('glasses', ['', '⭐️⭐️', '2027', '🕶️', '👓', '❤️❤️'])}
        </text>
      )}
      {a.spicyFace === 'Ślepa randka' && (
        <g transform="rotate(4 80 77)">
          <rect x="34" y="61" width="92" height="32" fill="#d20939" stroke="#ffd14d" strokeWidth="2" rx="6" />
          <path d="M37 78Q8 44 14 67L34 79Q5 87 18 98L35 81L21 111L30 107Z" fill="#ff1654" />
          <circle cx="34" cy="78" r="6" fill="#ffd14d" />
        </g>
      )}
      <text x="80" y="45" fontSize="37" fill="#ffe838">
        {hat}
      </text>
    </svg>
  )
}
