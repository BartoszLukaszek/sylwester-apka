import type { AddressInfo } from 'node:net'
import { io } from 'socket.io-client'
import { it, expect } from 'vitest'
import { createApp } from '../server/app.ts'
import { temporaryStateFile } from './helpers.ts'
import { initialAvatar } from '../shared/avatar.ts'

it('chroni sterowanie za proxy i pozwala grać z Androida', async () => {
  const online = { origin: 'https://test.example', key: 'test-only-password-234' }
  const app = await createApp({
    online,
    cacheName: 'mobile',
    stateFile: temporaryStateFile(),
    problems: [],
    dev: false,
    songs: [],
  })
  await new Promise<void>((resolve) => app.http.listen(0, '127.0.0.1', resolve))
  const base = 'http://127.0.0.1:' + (app.http.address() as AddressInfo).port
  const login = (key: string, origin = online.origin) =>
    fetch(base + '/host', {
      method: 'POST',
      headers: { origin },
      body: new URLSearchParams({ key }),
      redirect: 'manual',
    })
  const guest = io(base, { forceNew: true })
  const control = (cookie: string, origin = online.origin) =>
    io(base + '/host', {
      extraHeaders: { Cookie: cookie, Origin: origin },
      forceNew: true,
      reconnection: false,
    })
  const blocked = (cookie: string, origin?: string) =>
    new Promise((resolve) => {
      const socket = control(cookie, origin)
      socket.on('connect_error', () => {
        socket.disconnect()
        resolve(true)
      })
      socket.on('connect', () => {
        socket.disconnect()
        resolve(false)
      })
    })
  try {
    expect((await login('wrong')).status).toBe(401)
    expect((await login(online.key, 'https://other.example')).status).toBe(403)
    expect(await blocked('')).toBe(true)
    const result = await login(online.key)
    expect(result.status).toBe(303)
    const header = result.headers.get('set-cookie')!
    expect(header).toContain('HttpOnly')
    expect(header).toContain('Secure')
    const cookie = header.split(';')[0]!
    expect(await blocked(cookie, 'https://other.example')).toBe(true)
    const host = control(cookie)
    try {
      const info = { url: online.origin, qr: 'qr' }
      app.setJoinInfo(info)
      expect(await new Promise((resolve) => host.once('join', resolve))).toEqual(info)
      const state = new Promise((resolve) =>
        host.on('state', (s) => {
          if (s.players.length) resolve(s)
        }),
      )
      expect(await guest.emitWithAck('join', { name: 'Pixel', avatar: initialAvatar })).toMatchObject({
        ok: true,
      })
      expect(await state).toMatchObject({ players: [{ name: 'Pixel', avatar: initialAvatar }] })
    } finally {
      host.disconnect()
    }
  } finally {
    guest.disconnect()
    await app.close()
  }
})
