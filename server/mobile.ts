import { randomBytes, timingSafeEqual } from 'node:crypto'
import type { IncomingMessage } from 'node:http'
import express, { type Express } from 'express'

export function mobileHost(app: Express, key: string, origin: string) {
  if (key.length < 16) throw new Error('HOST_KEY musi mieć przynajmniej 16 znaków.')
  const secure = origin.startsWith('https://')
  const name = secure ? '__Host-gra' : 'gra-test'
  const session = randomBytes(32).toString('hex')
  const expected = Buffer.from(key)
  const authorized = (req: IncomingMessage) =>
    req.headers.cookie?.split(';').some((c) => c.trim() === name + '=' + session) === true
  const login = (wrong: boolean) => `<!doctype html><html lang="pl"><meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Panel prowadzącego</title><style>
  *{box-sizing:border-box}body{display:grid;place-items:center;min-height:100dvh;margin:0;padding:20px;background:radial-gradient(ellipse at top,#372261,#070d2b 68%);color:white;font:16px system-ui}
  form{display:grid;gap:16px;width:min(100%,390px)}b,a{color:#ffda69}h1{margin:0;font-size:30px}
  input,button{padding:15px;border-radius:12px;border:1px solid #807cb9;background:#191939;color:white;font:inherit;width:100%}
  button{font-weight:bold;background:#ffda69;color:#171636}a{text-align:center;padding:12px}
  </style><form action="/host" method="post"><b>♫ Jaka to piosenka?</b><h1>Panel prowadzącego</h1>
  <label for="key">Klucz prowadzącego</label><input id="key" name="key" type="password" required autocomplete="current-password">
  ${wrong ? '<span role="alert">Nieprawidłowy klucz.</span>' : ''}
  <button>Wejdź do panelu</button><a href="/">Jestem graczem</a></form></html>`
  app.use('/host', (_req, res, next) => {
    res.set({ 'Cache-Control': 'no-store', 'X-Frame-Options': 'DENY' })
    next()
  })
  app.post('/host', express.urlencoded({ extended: false, limit: '1kb' }), (req, res) => {
    if (req.headers.origin !== origin) return void res.sendStatus(403)
    const input = Buffer.from(typeof req.body?.key === 'string' ? req.body.key : '')
    if (input.length !== expected.length || !timingSafeEqual(input, expected))
      return void res.status(401).type('html').send(login(true))
    res.cookie(name, session, { httpOnly: true, secure, sameSite: 'strict', path: '/' })
    res.redirect(303, '/host')
  })
  app.get('/host', (req, res, next) => {
    if (authorized(req)) return next()
    res.type('html').send(login(false))
  })
  return (req: IncomingMessage) => authorized(req) && (!req.headers.origin || req.headers.origin === origin)
}
