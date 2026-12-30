// Jedna zamknięta lista opcji dla kreatora, serwera i zapisów gry.
export const options = {
  color: ['#ff4366', '#ff833b', '#ffd349', '#65e596', '#25d6de', '#498cff', '#a16bff', '#fa70cd'],
  skin: ['#ffe2c2', '#ffc49a', '#e89a6a', '#bc7249', '#8e4e36', '#5d332a'],
  hairColor: ['#241929', '#703c2a', '#bf4926', '#ffc44c', '#f4e3d2', '#fa4c91', '#574fff', '#23daca'],
  hair: ['Łysinka', 'Kolce', 'Loki', 'Kok', 'Afro', 'Mullet', 'Długie', 'Grzywka'],
  beard: ['Gładko', 'Wąs Janusza', 'Kozia bródka', 'Drwal'],
  face: ['Wesołek', 'Zadziora', 'Zdziwko', 'Śpioch'],
  hat: [
    'Bez czapki',
    'Cylinder',
    'Melonik',
    'Czapeczka',
    'Kokarda',
    'Słuchawki',
    'Daszek',
    'Kask',
    'Sombrero',
    'Mikołaj',
    'Rogi',
    'Piwosz',
    'Gołąb',
    'Disco',
    'Rybak',
    'Punk',
  ],
  glasses: ['Bez okularów', 'Gwiazdy', '2027', 'Ciemne', 'Kujon', 'Serca'],
  neck: ['Bez ozdób', 'Mucha', 'Boa', 'Łańcuch', 'Krawat', 'Kolczyki', 'Skrzydła', 'Aureola'],
  outfit: ['Garnitur', 'Dres', 'Koszulka', 'Bluza', 'Podkoszulek', 'Futro', 'Banan', 'Sukienka'],
  limbs: ['Klasyk', 'Klapki i skary', 'Bicepsy', 'Złoty zegarek'],
  dance: ['Salto', 'Robot', 'Bączek', 'Gitara', 'Helikopter', 'Balet', 'Disco', 'Ukłon', 'Lasso', 'Twerk'],
  spicyHat: [
    'Bez czapki',
    'Kutasorożec',
    'Gumka XXL',
    'Dwie pały',
    'Wibroopaska',
    'Króliczek',
    'Stanik na łbie',
    'Król pał',
    'Złoty korek',
    'Kocica',
    'Czereśnie',
    'Diablica',
    'Dupna czapka',
  ],
  spicyFace: [
    'Bez maski',
    'Maska BDSM',
    'Knebel',
    'Cycokulary',
    'XXX',
    '69',
    'Ślepa randka',
    'Usta XXL',
    'Byczek',
    'Wąs 18+',
    'Wiśniowe',
    'Piksele',
    'Kocia maska',
  ],
  spicy: [
    'Bez dodatku',
    'Strap-on',
    'Kajdanki',
    'Stanik XXL',
    'Stringi',
    'Obroża',
    'Cenzura',
    'Uprząż',
    'Gorset',
    'Frędzelki',
    'Pas cnoty',
    'Mankini',
    'Taśma X',
  ],
  spicyProp: [
    'Bez rekwizytu',
    'Rurka VIP',
    'Pejcz',
    'Kutasomiecz',
    'Wibromikrofon',
    'Lizak 69',
    'Klapsownica',
    'Trójząb XXX',
    'Różdżka G',
    'Korek XL',
    'Gumka w folii',
    'Szampan',
    'Kula miłości',
  ],
} as const

export type Avatar = { -readonly [K in keyof typeof options]: (typeof options)[K][number] }
export type Part = keyof Avatar
export const parts = Object.keys(options) as Part[]

export function isAvatar(value: unknown): value is Avatar {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false
  const fields = value as Record<string, unknown>
  return (
    Object.keys(fields).length === parts.length &&
    parts.every((key) => (options[key] as readonly unknown[]).includes(fields[key]))
  )
}

export const initialAvatar: Avatar = {
  color: '#a16bff',
  skin: '#ffc49a',
  hairColor: '#703c2a',
  hair: 'Loki',
  beard: 'Gładko',
  face: 'Wesołek',
  hat: 'Słuchawki',
  glasses: 'Gwiazdy',
  neck: 'Łańcuch',
  outfit: 'Garnitur',
  limbs: 'Klasyk',
  dance: 'Disco',
  spicyHat: 'Bez czapki',
  spicyFace: 'Bez maski',
  spicy: 'Bez dodatku',
  spicyProp: 'Bez rekwizytu',
}

// Migracja poprzednich zapisów z jednym albo trzema polami 18+.
export function readAvatar(value: unknown): Avatar | undefined {
  if (isAvatar(value)) return value
  if (!value || typeof value !== 'object' || !('spicy' in value)) return
  const legacy = !('spicyHat' in value) && !('spicyFace' in value)
  const moved = value.spicy === 'Rurka VIP' || value.spicy === 'Pejcz'
  const headband = legacy && (value.spicy === 'Wibroopaska' || value.spicy === 'Króliczek')
  const updated = {
    spicyProp: moved ? value.spicy : initialAvatar.spicyProp,
    ...value,
    ...(legacy && {
      spicyHat: headband ? value.spicy : initialAvatar.spicyHat,
      spicyFace: initialAvatar.spicyFace,
    }),
    spicy:
      headband || moved
        ? initialAvatar.spicy
        : legacy && value.spicy === 'Po godzinach'
          ? 'Uprząż'
          : value.spicy,
  }
  return isAvatar(updated) ? updated : undefined
}
