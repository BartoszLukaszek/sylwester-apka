import { lazy, Suspense, useEffect, useRef, useState, type FormEvent } from 'react'
import { initialAvatar, readAvatar, options, parts, type Avatar, type Part } from '../../shared/avatar.ts'
import type { SaveResult } from '../../shared/types.ts'
import { WhenBroken } from './WhenBroken.tsx'
import { FlatAvatar } from './FlatAvatar.tsx'
import './creator.css'

const Stage = lazy(() => import('./AvatarStage.tsx').then((m) => ({ default: m.AvatarStage })))
const Samples = lazy(() => import('./AvatarStage.tsx').then((m) => ({ default: m.Thumbnails })))
const storageKey = 'gra-ludzik-v1'
const tabs = [
  ['Strój', 'outfit', 'limbs'],
  ['Twarz', 'face', 'beard'],
  ['Włosy', 'hair'],
  ['Głowa', 'hat', 'glasses'],
  ['Dodatki', 'neck'],
  ['Taniec', 'dance'],
  ['18+', 'spicyHat', 'spicyFace', 'spicy', 'spicyProp'],
] as const
const labels: Record<Part, string> = {
  color: 'Kolor stroju i pulpitu',
  skin: 'Karnacja',
  hairColor: 'Kolor włosów i zarostu',
  hair: 'Fryzura',
  beard: 'Zarost',
  outfit: 'Ubranie',
  limbs: 'Ręce i nogi',
  face: 'Mina',
  hat: 'Nakrycie głowy',
  glasses: 'Okulary',
  neck: 'Dodatki',
  dance: 'Taniec zwycięstwa',
  spicyHat: 'Głowa',
  spicyFace: 'Twarz',
  spicy: 'Ciało',
  spicyProp: 'Akcesoria',
}
function remembered(): Avatar {
  try {
    const avatar = JSON.parse(localStorage.getItem(storageKey) ?? 'null')
    const saved = readAvatar(avatar)
    if (saved) return saved
  } catch {
    /* Przy braku pamięci przeglądarki działa zapis na serwerze. */
  }
  return { ...initialAvatar, color: pick(options.color) }
}

function pick<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)]!
}

function randomAvatar(adult: boolean): Avatar {
  const avatar = { ...initialAvatar }
  for (const part of parts) {
    Object.assign(avatar, { [part]: pick<string>(options[part]) })
  }
  if (!adult) return { ...avatar, ...clean }
  avatar.spicyProp = pick(options.spicyProp.slice(1))
  avatar.spicy = pick(options.spicy.slice(1))
  avatar.neck = pick(['Bez ozdób', 'Skrzydła', 'Kolczyki'] as const)
  const withHat = change(avatar, 'spicyHat', pick(options.spicyHat.slice(1)))
  return change(withHat, 'spicyFace', pick(options.spicyFace.slice(1)))
}

const clean = {
  spicyProp: 'Bez rekwizytu',
  spicy: 'Bez dodatku',
  spicyHat: 'Bez czapki',
  spicyFace: 'Bez maski',
} as const

function change(avatar: Avatar, part: Part, value: string): Avatar {
  const next = { ...avatar, [part]: value }
  if (part === 'hat') next.spicyHat = clean.spicyHat
  if (part === 'spicyHat' && value !== clean.spicyHat) {
    next.hat = 'Bez czapki'
    if (next.neck === 'Aureola') next.neck = 'Bez ozdób'
  }
  if (part === 'neck' && value === 'Aureola') next.spicyHat = clean.spicyHat
  const mask = next.spicyFace === 'Maska BDSM'
  const coversMouth = mask || ['Knebel', 'Usta XXL', 'Byczek', 'Wąs 18+'].includes(next.spicyFace)
  const coversEyes = mask || (next.spicyFace !== clean.spicyFace && !coversMouth)
  if ((part === 'glasses' && coversEyes) || (part === 'beard' && coversMouth) || (part === 'hair' && mask))
    next.spicyFace = clean.spicyFace
  if (part === 'spicyFace') {
    if (coversEyes) next.glasses = 'Bez okularów'
    if (coversMouth) next.beard = 'Gładko'
  }
  return next
}

type Props = {
  name: string
  saved?: Avatar
  connected: boolean
  cancel?: () => void
  save: (name: string, avatar: Avatar, reply: (result: SaveResult) => void) => void
}

export function Creator({ name: previousName, saved, connected, cancel, save }: Props) {
  const [avatar, setAvatar] = useState(() => saved ?? remembered())
  const [name, setName] = useState(previousName)
  const [tab, setTab] = useState<number>(0)
  const [selected, setSelected] = useState<Part>('outfit')
  const [dancing, setDancing] = useState(false)
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)
  const turn = useRef(0)
  const drag = useRef(0)
  const [title, first, second, third, fourth] = tabs[tab]!
  const colors =
    selected === 'outfit'
      ? 'color'
      : selected === 'face'
        ? 'skin'
        : selected === 'hair' || selected === 'beard'
          ? 'hairColor'
          : null
  const adult = title === '18+'
  const removable =
    selected === 'spicyHat' || selected === 'spicyFace' || selected === 'spicy' || selected === 'spicyProp'
  const items = removable ? options[selected].slice(1) : options[selected]
  const columns = items.length === 6 ? 3 : 4
  const choices = items.map((value) => change(avatar, selected, value))
  const [lite, setLite] = useState(() => /Android/i.test(navigator.userAgent))
  const [ready, setReady] = useState(false)
  useEffect(() => {
    if (ready || lite) return
    const id = setTimeout(() => setLite(true), 7000)
    return () => clearTimeout(id)
  }, [ready, lite])
  const fallback = (
    <div className={dancing ? 'flat dancing' : 'flat'}>
      <FlatAvatar avatar={avatar} />
    </div>
  )
  function submit(e: FormEvent) {
    e.preventDefault()
    if (pending || !connected) return
    if (!name.trim()) {
      setError('Wpisz swoje imię.')
      e.currentTarget.querySelector('input')?.focus()
      return
    }
    setPending(true)
    setError('')
    save(name.trim(), avatar, (result) => {
      setPending(false)
      if (!result.ok) return setError(result.error)
      try {
        localStorage.setItem(storageKey, JSON.stringify(avatar))
      } catch {
        /* Zapisano na serwerze. */
      }
    })
  }
  function select(part: Part) {
    setSelected(part)
    setDancing(part === 'dance')
  }
  function randomize(spicy: boolean) {
    setAvatar(randomAvatar(spicy))
    turn.current = 0
  }
  return (
    <main className="dressing">
      <form className="studio" onSubmit={submit}>
        <header className="studio-bar">
          <div className="logo">
            <span aria-hidden="true">♫</span> Jaka to piosenka?
          </div>
          <div className={connected ? 'online' : 'offline'} role="status">
            {connected ? 'Połączono' : 'Łączenie…'}
          </div>
        </header>
        <section className="mirror" aria-label="Podgląd postaci">
          <div className="spotlights" />
          <div className="sparkles" aria-hidden="true">
            {Array.from({ length: 19 }, (_, i) => (
              <i
                key={i}
                style={{
                  left: ((i * 47 + 7) % 97) + '%',
                  top: ((i * 37 + 13) % 91) + '%',
                  fontSize: 9 + (i % 4) * 5,
                }}
              >
                ✦
              </i>
            ))}
          </div>
          <div className="pedestal" />
          <div
            className="model"
            aria-label="Przeciągnij, aby obrócić ludzika"
            onPointerDown={(event) => {
              event.currentTarget.setPointerCapture(event.pointerId)
              drag.current = event.clientX
            }}
            onPointerMove={(event) => {
              if (!event.currentTarget.hasPointerCapture(event.pointerId)) return
              turn.current += (event.clientX - drag.current) * 0.02
              drag.current = event.clientX
            }}
          >
            {lite ? (
              fallback
            ) : (
              <WhenBroken show={fallback}>
                <Suspense fallback={<div className="no-preview">Ładuję ludzika…</div>}>
                  <Stage onReady={setReady} avatar={avatar} rotation={turn} dance={dancing} />
                </Suspense>
              </WhenBroken>
            )}
          </div>
          {!cancel && (
            <a className="lite-tag" style={{ left: 'auto', right: 12 }} href="/host">
              Prowadzę grę
            </a>
          )}
          <button
            type="button"
            className="lite-tag"
            onClick={() => {
              setReady(false)
              setLite(!lite)
            }}
          >
            Włącz {lite ? '3D' : '2D'}
          </button>
          {!lite && (
            <div className="rotate">
              <button type="button" aria-label="Obróć w lewo" onClick={() => (turn.current -= Math.PI / 4)}>
                ‹
              </button>
              <button type="button" aria-label="Obróć w prawo" onClick={() => (turn.current += Math.PI / 4)}>
                ›
              </button>
            </div>
          )}
          <div className="mirror-tools">
            <button type="button" onClick={() => randomize(false)}>
              <span>⚄</span> Losuj
            </button>
            <button type="button" aria-pressed={dancing} onClick={() => setDancing(!dancing)}>
              <span>♫</span> {dancing ? 'Zatrzymaj' : 'Testuj taniec'}
            </button>
          </div>
        </section>
        <section className="closet">
          <h1>Twój ludzik</h1>
          <nav aria-label="Kategorie wyglądu">
            {tabs.map(([label, part], i) => (
              <button
                key={part}
                type="button"
                aria-pressed={tab === i}
                onClick={() => {
                  setTab(i)
                  select(part)
                }}
              >
                {label}
              </button>
            ))}
          </nav>
          <div className="wardrobe-body" key={tab}>
            <div className="subtabs">
              {second ? (
                (fourth && third ? [first, second, third, fourth] : [first, second]).map((part) => (
                  <button
                    type="button"
                    key={part}
                    aria-pressed={selected === part}
                    onClick={() => select(part)}
                  >
                    {labels[part]}
                  </button>
                ))
              ) : (
                <h2>{labels[first]}</h2>
              )}
              {adult && (
                <button className="spicy-roll" type="button" onClick={() => randomize(true)}>
                  ⚄ Losuj 18+
                </button>
              )}
            </div>
            <div
              className="swatch-grid"
              style={{ gridTemplateColumns: 'repeat(' + columns + ', minmax(0,1fr))' }}
              role="group"
              aria-label={title}
            >
              {choices.map((choice) => {
                const value = choice[selected]
                return (
                  <button
                    type="button"
                    key={value}
                    aria-pressed={avatar[selected] === value}
                    onClick={() => {
                      setAvatar(choice)
                      if (selected === 'dance') setDancing(true)
                    }}
                  >
                    {lite && (
                      <div className="flat-mini">
                        <FlatAvatar avatar={choice} />
                      </div>
                    )}
                    <span>{value}</span>
                  </button>
                )
              })}
              {!lite && (
                <div className="minis" aria-hidden="true">
                  <WhenBroken show={null}>
                    <Suspense fallback={null}>
                      <Samples part={selected} choices={choices} columns={columns} />
                    </Suspense>
                  </WhenBroken>
                </div>
              )}
            </div>
            {adult && (
              <div className="flex items-center justify-evenly">
                {removable && (
                  <button
                    className="clear-spicy"
                    type="button"
                    aria-pressed={avatar[selected] === clean[selected]}
                    onClick={() => setAvatar(change(avatar, selected, clean[selected]))}
                  >
                    {clean[selected]}
                  </button>
                )}
                <button
                  className="clear-spicy"
                  type="button"
                  onClick={() => setAvatar({ ...avatar, ...clean })}
                >
                  Zdejmij wszystko z 18+
                </button>
              </div>
            )}
            {colors && (
              <fieldset className="colors">
                <legend>{labels[colors]}</legend>
                {options[colors].map((value, i) => (
                  <button
                    type="button"
                    key={value}
                    aria-label={labels[colors] + ' ' + (i + 1)}
                    style={{ backgroundColor: value }}
                    aria-pressed={avatar[colors] === value}
                    onClick={() => setAvatar(change(avatar, colors, value))}
                  />
                ))}
              </fieldset>
            )}
          </div>
        </section>
        <footer className="enter">
          {error && <p role="alert">{error}</p>}
          {cancel ? (
            <button type="button" className="cancel" onClick={cancel} disabled={pending}>
              Anuluj
            </button>
          ) : (
            <input
              aria-label="Twoje imię"
              placeholder="Twoje imię"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={20}
              autoComplete="off"
              enterKeyHint="go"
            />
          )}
          <button className="ready" disabled={pending || !connected}>
            {pending ? 'Chwileczkę…' : cancel ? 'Zapisz wygląd' : 'Wchodzę do gry'} <b>→</b>
          </button>
        </footer>
      </form>
    </main>
  )
}
