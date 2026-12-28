// País de quem abre o app, pelo fuso horário do aparelho: sem pedir localização e sem internet.
// Fonte: zone.tab da IANA (domínio público), o mesmo arquivo dos fusos por país.
import tabela from '../../data/fontes/iana-zone.tab?raw'

// O navegador ainda devolve nomes antigos ("Asia/Calcutta"): compara os dois já traduzidos por ele.
const canonico = (fuso: string) => {
  try {
    return new Intl.DateTimeFormat('en', { timeZone: fuso }).resolvedOptions().timeZone
  } catch {
    return fuso
  }
}

export function paisDoAparelho(fuso = Intl.DateTimeFormat().resolvedOptions().timeZone, linguas: readonly string[] = navigator.languages ?? []): string | undefined {
  const zonas = tabela.split('\n').filter((l) => l && l[0] !== '#').map((l) => l.trim().split('\t'))
  const alvo = canonico(fuso)
  const achada = zonas.find((z) => z[2] === fuso) ?? zonas.find((z) => canonico(z[2]) === alvo)
  // Fuso sem país (UTC): vale a região do idioma ("pt-BR").
  return achada?.[0] ?? linguas.map((l) => l.split('-').at(-1)!).find((r) => /^[A-Z]{2}$/.test(r))
}
