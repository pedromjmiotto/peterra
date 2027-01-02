import { IDIOMA } from '../textos'

// O que cada ajuste e cada opção dele fazem (abre ao tocar no nome do ajuste).
// shortcut: só português e inglês; passar para src/i18n se precisar nos outros idiomas.
const PT = {
  dificuldade: 'Com fronteiras: o país acende ao passar por cima e os acertos ficam com o nome escrito. Sem pistas: sem esses auxílios e sem cores separando os países, mas vale o dobro de pontos.',
  idioma: 'Muda a língua do app inteiro, inclusive os nomes dos países. Toque na língua atual, à direita, para escolher outra.',
  lupa: 'Ligada: os países muito pequenos aparecem aumentados no mapa, mais fáceis de tocar. Desligada: tudo no tamanho real.',
  nomeLocal: 'Ligado: ao revelar um país, mostra também o nome na língua dele. Desligado: só no idioma do app.',
  tema: 'Automático: segue o aparelho. Claro: fundo claro. Escuro: fundo escuro, cansa menos à noite.',
  tamanhoTexto: 'Normal: letras no tamanho padrão. Grande: letras maiores no app todo.',
  contraste: 'Ligado: cores e linhas mais fortes, mais fáceis de enxergar. Desligado: cores normais.',
  daltonismo: 'Ligado: troca o verde e o vermelho por cores que quem tem daltonismo distingue. Desligado: cores normais.',
  fonteDislexia: 'Ligada: usa uma letra desenhada para facilitar a leitura de quem tem dislexia. Desligada: letra normal.',
  reduzirMovimento: 'Ligado: tira quase todas as animações. Desligado: a tela se movimenta normalmente.',
  mostrarFps: 'Ligado: mostra quantos quadros por segundo o app está desenhando. Serve para testar a fluidez.',
  mapaRealista: 'Ligado: o mapa mostra o relevo, com montanhas e planícies. Desligado: mapa liso, de cores chapadas.',
  mapaEscuro: 'Ligado: o fundo do mapa fica escuro. Desligado: fundo claro.',
  corMapa: 'Escolhe a cor dos países no mapa: Padrão, Bege ou Cinza.',
  mapaLimpo: 'Ligado: nenhum nome é escrito no mapa. Desligado: os nomes aparecem.',
  tons: 'Ligado: países vizinhos ganham tons diferentes, para separar um do outro. Desligado: todos da mesma cor.',
  mostrarRios: 'Ligado: desenha os principais rios e lagos. Desligado: só a terra.',
  mostrarDisputas: 'Ligado: avisa sobre territórios disputados depois das respostas e nas fichas. Desligado: sem avisos.',
  marcador: 'Tamanho da marca que aponta países muito pequenos: Pequeno, Médio ou Grande.',
  vista: 'Como desenhar fronteiras disputadas. ONU: como a ONU reconhece. Quem controla: como é na prática. País do idioma: como o país da língua escolhida vê.',
  som: 'Ligado: toca sons ao acertar e errar. Desligado: silêncio.',
  vibracao: 'Ligada: o celular vibra quando você erra. Desligada: não vibra.',
}
const EN: typeof PT = {
  dificuldade: 'With borders: countries light up under the pointer and correct answers keep their names. No hints: none of that and no colors telling countries apart, but points count double.',
  idioma: 'Changes the language of the whole app, including country names. Tap the current language, on the right, to pick another.',
  lupa: 'On: very small countries are drawn bigger, easier to tap. Off: everything at real size.',
  nomeLocal: "On: a revealed country also shows its name in its own language. Off: only the app's language.",
  tema: 'Automatic: follows your device. Light: light background. Dark: dark background, easier at night.',
  tamanhoTexto: 'Normal: standard text size. Large: bigger text everywhere.',
  contraste: 'On: stronger colors and lines. Off: normal colors.',
  daltonismo: 'On: replaces green and red with colors that color-blind people can tell apart. Off: normal colors.',
  fonteDislexia: 'On: a typeface designed to help readers with dyslexia. Off: normal typeface.',
  reduzirMovimento: 'On: removes almost all animations. Off: normal movement.',
  mostrarFps: 'On: shows how many frames per second the app draws. Useful to test smoothness.',
  mapaRealista: 'On: the map shows relief, with mountains and plains. Off: flat colors.',
  mapaEscuro: 'On: dark map background. Off: light background.',
  corMapa: 'Picks the color of the countries on the map: Default, Beige or Gray.',
  mapaLimpo: 'On: no names are written on the map. Off: names show.',
  tons: 'On: neighboring countries get different shades. Off: all the same color.',
  mostrarRios: 'On: draws the main rivers and lakes. Off: land only.',
  mostrarDisputas: 'On: notes about disputed territories after answers and on country cards. Off: no notes.',
  marcador: 'Size of the marker that points at very small countries: Small, Medium or Large.',
  vista: "How disputed borders are drawn. UN: as the UN recognizes. Who controls: as it is on the ground. Language country: as the chosen language's country sees it.",
  som: 'On: sounds for right and wrong answers. Off: silent.',
  vibracao: 'On: the phone vibrates when you miss. Off: no vibration.',
}
export type IdAjuste = keyof typeof PT
export const explicar = (id: IdAjuste) => (IDIOMA.startsWith('pt') ? PT : EN)[id]
