import { useEffect } from 'react'
import { lerConfig } from '../config'

// A tela não apaga durante o quiz. No APK quem segura é o Android; no navegador, o Wake Lock.
export function useTelaLigada(rodando: boolean) {
  useEffect(() => {
    if (!rodando || !lerConfig().telaLigada) return
    const app = (window as unknown as { PeTerraApp?: { manterTela?: (l: boolean) => void } }).PeTerraApp
    if (app?.manterTela) {
      app.manterTela(true)
      return () => app.manterTela!(false)
    }
    let trava: WakeLockSentinel | undefined
    let fim = false
    // O navegador solta a trava quando a aba some: pede de novo na volta.
    const pedir = () => {
      if (document.visibilityState === 'visible') navigator.wakeLock?.request('screen').then((t) => { if (fim) void t.release(); else trava = t }, () => {})
    }
    pedir()
    document.addEventListener('visibilitychange', pedir)
    return () => {
      fim = true
      document.removeEventListener('visibilitychange', pedir)
      void trava?.release()
    }
  }, [rodando])
}
