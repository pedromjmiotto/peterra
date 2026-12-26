// Os testes trocam de idioma sem esperar: todos os dicionários já vêm prontos.
import { carregarIdioma, IDIOMAS } from './idiomas'

await Promise.all(IDIOMAS.map(carregarIdioma))
