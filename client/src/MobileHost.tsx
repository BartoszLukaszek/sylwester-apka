import { useEffect, useState } from 'react'
import type { JoinInfo } from '../../shared/types.ts'
import { Button } from './Button.tsx'

export function useKeepAwake(active: boolean) {
  useEffect(() => {
    if (!active || !navigator.wakeLock) return
    let disposed = false
    let lock: WakeLockSentinel | undefined
    async function acquire() {
      if (document.visibilityState !== 'visible' || (lock && !lock.released)) return
      try {
        lock = await navigator.wakeLock.request('screen')
        if (disposed) await lock.release()
      } catch {
        /* Tryb oszczędzania baterii może odmówić. */
      }
    }
    void acquire()
    document.addEventListener('visibilitychange', acquire)
    return () => {
      disposed = true
      document.removeEventListener('visibilitychange', acquire)
      void lock?.release()
    }
  }, [active])
}

export function Invite({ info, lobby }: { info: JoinInfo; lobby: boolean }) {
  const [message, setMessage] = useState('')
  async function share() {
    try {
      if (navigator.share) await navigator.share({ title: 'Jaka to piosenka?', url: info.url })
      else {
        await navigator.clipboard.writeText(info.url)
        setMessage('Link skopiowany')
      }
    } catch (e) {
      if ((e as Error).name !== 'AbortError') setMessage('Przytrzymaj adres, aby go skopiować.')
    }
  }
  return (
    <details key={String(lobby)} open={lobby} className="rounded-xl border border-line bg-panel p-3">
      <summary className="cursor-pointer text-lg font-bold text-bulb">Zaproś graczy</summary>
      <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
        <img className="w-40 rounded-xl" src={info.qr} alt="Kod QR dla graczy" />
        <div className="flex min-w-0 flex-col gap-2 text-center">
          <span className="select-all break-all text-soft">{info.url}</span>
          <Button primary onClick={share}>
            Udostępnij link
          </Button>
          <span role="status">{message}</span>
        </div>
      </div>
    </details>
  )
}
