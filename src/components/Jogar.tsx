import { TEXTOS } from '../textos'

// Botão que começa um jogo: "Jogar: Clicar", para não parecer filtro dos recordes.
export function RotuloJogar({ rotulo }: { rotulo: string }) {
  return <>{`${TEXTOS.jogar}: ${rotulo}`}</>
}
