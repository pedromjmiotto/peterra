// Territórios dos quizzes "com territórios": códigos de src/data/fontes/countries.json (região e não é país do jogo) que o mapa tem como desenhar.
// Fora, por não haver contorno próprio nas fontes: Cocos, Natal, Tokelau, Svalbard, Bouvet e Ilhas Distantes dos EUA.
export const TERRITORIOS: Record<string, string[]> = {
  'Américas': ['AI', 'AW', 'BL', 'BM', 'BQ', 'CW', 'FK', 'GF', 'GL', 'GP', 'KY', 'MF', 'MQ', 'MS', 'PM', 'PR', 'SX', 'TC', 'VG', 'VI'],
  Europa: ['AX', 'FO', 'GG', 'GI', 'IM', 'JE'],
  'África': ['IO', 'RE', 'SH', 'YT'],
  'Ásia': ['HK', 'MO'],
  Oceania: ['AS', 'CK', 'GU', 'MP', 'NC', 'NF', 'NU', 'PF', 'PN', 'WF'],
}
