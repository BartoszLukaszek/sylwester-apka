import { copyFileSync, constants, mkdirSync } from 'node:fs'
import path from 'node:path'
import QRCode from 'qrcode'
import { songs as songList } from '../songs.ts'
import { createApp } from './app.ts'
import { findLanAddress, isPortFree } from './network.ts'
import { checkSongs } from './songs.ts'

const PORT = Number(process.env.PORT) || 3000
const urlSetting =
  process.env.PUBLIC_URL ||
  (process.env.RAILWAY_PUBLIC_DOMAIN && 'https://' + process.env.RAILWAY_PUBLIC_DOMAIN)
const online = urlSetting
  ? { origin: new URL(urlSetting).origin, key: process.env.HOST_KEY ?? '' }
  : undefined
if ((process.env.HOST_KEY || process.env.RAILWAY_ENVIRONMENT || process.env.ONLINE_ONLY) && !online)
  throw new Error('Brak PUBLIC_URL')
if (online && !online.origin.startsWith('https://') && !/^http:\/\/localhost:\d+$/.test(online.origin))
  throw new Error('PUBLIC_URL wymaga HTTPS')
const dev = !online && process.env.NODE_ENV !== 'production'
const stateFile = path.resolve(process.env.STATE_FILE || 'data/state.json')

// Sprawdzamy to na samym początku, żeby druga kopia gry nie ruszyła plików pierwszej.
if (!(await isPortFree(PORT))) {
  console.error(`\nPort ${PORT} jest zajęty. Gra pewnie działa już w innym oknie terminala.\n`)
  process.exit(1)
}

if (online) {
  mkdirSync(path.dirname(stateFile), { recursive: true })
  for (const name of ['library.json', 'playlists.json']) {
    try {
      copyFileSync(
        path.resolve('seed', name),
        path.join(path.dirname(stateFile), name),
        constants.COPYFILE_EXCL,
      )
    } catch (e) {
      if ((e as NodeJS.ErrnoException).code !== 'EEXIST') throw e
    }
  }
}
const { songs, problems } = checkSongs(songList)
const app = await createApp({ online, dev, cacheName: `gra-${PORT}`, stateFile, problems, songs })

app.http.on('error', (error) => {
  console.error(error)
  process.exit(1)
})

// Mac może zmienić sieć w trakcie, więc co 5 sekund sprawdzamy adres od nowa.
let lastUrl = ''
async function refreshAddress() {
  const ip = process.env.HOST_IP || findLanAddress()
  const url = online?.origin ?? `http://${ip ?? 'localhost'}:${PORT}`
  if (url === lastUrl) return
  lastUrl = url
  app.setJoinInfo({ url, qr: await QRCode.toDataURL(url, { width: 600, margin: 2 }) })
  console.log(`\n  Telefony:    ${url}`)
  if (!online && !ip) console.log('  Uwaga: Mac nie jest w żadnej sieci. Telefony się nie połączą.')
}

app.http.listen(PORT, '0.0.0.0', async () => {
  await refreshAddress()
  console.log(`  Telewizor:   ${online?.origin ?? 'http://localhost:' + PORT}/tv`)
  console.log(`  Prowadzący:  ${online?.origin ?? 'http://localhost:' + PORT}/host`)
  console.log(`\n  Piosenki: ${app.songCount}`)
  for (const problem of app.problems) console.log(`  ! ${problem}`)
  console.log()
  if (!online) setInterval(refreshAddress, 5000)
})
