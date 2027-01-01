// Guia ilustrado em português. Os outros idiomas usam o texto antigo de Ajuda (textos de cada idioma).
export interface SecaoGuia {
  id: string
  titulo: string
  passos: string[]
}

export const GUIA_INTRO = 'Tudo o que o PeTerra mostra, passo a passo. Em todas as telas, a seta no canto volta para a anterior.'

export const GUIA: SecaoGuia[] = [
  { id: 'inicio', titulo: 'Tela inicial', passos: [
    'Modo treino: quizzes de mapa, bandeiras e capitais.',
    'Desafio diário: um desafio novo por dia. A Revisão do dia aparece quando há o que rever.',
    'Favoritos guarda os seus quizzes. No alto ficam Ajuda, Buscar e Ajustes.',
  ] },
  { id: 'escolher', titulo: 'Escolher e jogar um quiz', passos: [
    'Em Modo treino, toque no continente (ou em Mundo inteiro).',
    'No alto, escolha Países, Estados, Modo domínio ou Outros, e depois o quiz.',
    'Escolha como responder: Jogar: Clicar, Jogar: Digitar ou Jogar: Contagem regressiva.',
    'Estudar mostra o mapa com os nomes, para decorar antes de jogar.',
    'Ao lado da porcentagem de cada quiz aparece quantos países, estados ou lugares ele pergunta.',
  ] },
  { id: 'clicar', titulo: 'Clicar e digitar', passos: [
    'Clicar: aparece o nome de um lugar; toque nele no mapa.',
    'Digitar: escreva o nome e confirme.',
    'A cor do acerto conta: branco, de primeira; amarelo, depois de errar; vermelho, não acertou.',
  ] },
  { id: 'relogio', titulo: 'Contagem regressiva', passos: [
    'Libera depois que você completa o quiz.',
    'O tempo limite é o seu melhor tempo: tente bater esse recorde.',
  ] },
  { id: 'fronteiras', titulo: 'Com e sem fronteiras', passos: [
    'Com fronteiras: os limites entre os países aparecem e o acerto vale menos pontos.',
    'Sem fronteiras: os limites somem e o acerto vale mais.',
    'O modo sem fronteiras só se libera no quiz que você completou 100% com fronteiras.',
  ] },
  { id: 'cores', titulo: 'Marcas e cores', passos: [
    'Check verde: você já fez o quiz ao menos uma vez.',
    'Estrela dourada: quiz dominado, feito sem errar.',
    'No mapa, os vizinhos do país aparecem em verde escuro, para você se orientar.',
  ] },
  { id: 'estrelas', titulo: 'As três estrelas do continente', passos: [
    '1ª estrela: fazer todos os quizzes de países do continente, grupos incluídos (como União Europeia e Escandinávia).',
    '2ª estrela: completar os estados de todos os países do continente que têm quiz de estados.',
    '3ª estrela: completar os quizzes de capitais e bandeiras nos quatro modos, com todos os países.',
    'Estrela branca: ainda falta. Estrela dourada: conquistada.',
  ] },
  { id: 'capitais', titulo: 'Capitais e bandeiras', passos: [
    'Em Modo treino, abra um continente e toque em Outros: lá estão Capitais, Bandeiras (de países e de estados) e Geografia física.',
    'Em Mundo inteiro, Outros também tem o botão Mais quizzes. A busca do alto acha um quiz pelo nome.',
    'Modos: capital → país, país → capital, bandeira → país e país → bandeira.',
    'Cada rodada passa por todos os países do continente naquele modo.',
    'Os países que você já acertou ficam em verde na lista.',
  ] },
  { id: 'pontos', titulo: 'Pontos e recordes', passos: [
    'Cada acerto vale 10 pontos.',
    'Recordes e tempos ficam salvos neste aparelho, separados por pessoa.',
    'Em Ajustes, Estatísticas mostra o seu progresso.',
  ] },
  { id: 'mapa', titulo: 'Mexer no mapa', passos: [
    'Com dois dedos, amplie ou reduza. Com um dedo, arraste para mover.',
    'No teclado, use as setas para mover e Enter para escolher.',
  ] },
]
