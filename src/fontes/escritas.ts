const menores = () => import('./escritas-menores')
const japones = () => import('@fontsource/noto-sans-jp/400.css')
const coreano = () => import('@fontsource/noto-sans-kr/400.css')
const chines = () => import('@fontsource/noto-sans-sc/400.css')

// A escrita do idioma do jogo vem logo: esperando a vez, a tela inicial abria com outra letra.
export const escritaDoIdioma = (idioma: string): Promise<unknown> | undefined =>
  idioma === 'ja' ? japones() : idioma === 'ko' ? coreano() : idioma === 'zh' ? chines() : 'am ar as bn fa gu he hi kn ml mr my ne or pa ta te th ur'.split(' ').includes(idioma) ? menores() : undefined

const ocioso = () => new Promise<void>((r) => ('requestIdleCallback' in window ? requestIdleCallback(() => r(), { timeout: 3000 }) : setTimeout(r, 200)))

// Uma de cada vez, nas folgas: juntas, seguravam o celular por mais de 0,1 s.
export async function carregarEscritas() {
  for (const trazer of [menores, japones, coreano, chines]) {
    await ocioso()
    await trazer()
  }
}
