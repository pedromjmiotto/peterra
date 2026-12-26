// "Osrednjeslovenska" não cabe na meia largura do celular e quebrava no meio: palavra longa sai em letra menor.
export const NomeBotao = ({ nome }: { nome: string }) => (/[^\s-]{14}/.test(nome) ? <span className="nome-longo">{nome}</span> : nome)
