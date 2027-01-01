import { useState, type FormEvent } from 'react'
import { CabecalhoTela } from '../components/Cabecalho'
import { IDIOMA } from '../textos'
import { entrar, sair, sessao, sincronizar } from './servico'

// shortcut: textos só em português e inglês; passar para src/i18n nos outros idiomas depois que a conta estiver no ar.
const PT = { titulo: 'Conta', email: 'E-mail', senha: 'Senha (6 letras ou mais)', entrar: 'Entrar', criar: 'Criar conta', sair: 'Sair', salvar: 'Salvar agora', salvo: 'Progresso salvo.', confirme: 'Conta criada. Confirme pelo e-mail e depois toque em Entrar.', invalido: 'E-mail ou senha errados.', existe: 'Esse e-mail já tem conta.', curta: 'Senha curta demais.', falhou: 'Não deu certo. Confira a internet e tente de novo.', fica: 'O progresso continua neste aparelho mesmo sem conta.' }
const EN: typeof PT = { titulo: 'Account', email: 'Email', senha: 'Password (6 characters or more)', entrar: 'Sign in', criar: 'Create account', sair: 'Sign out', salvar: 'Save now', salvo: 'Progress saved.', confirme: 'Account created. Confirm it in your email, then sign in.', invalido: 'Wrong email or password.', existe: 'This email already has an account.', curta: 'Password too short.', falhou: 'It did not work. Check the internet and try again.', fica: 'Your progress stays on this device even without an account.' }
export const textosConta = () => (IDIOMA.startsWith('pt') ? PT : EN)

const ERROS: Record<string, keyof typeof PT> = { invalid_credentials: 'invalido', user_already_exists: 'existe', weak_password: 'curta', email_not_confirmed: 'confirme' }

export function Conta({ onVoltar }: { onVoltar: () => void }) {
  const T = textosConta()
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [aviso, setAviso] = useState('')
  const [ocupado, setOcupado] = useState(false)
  const eu = sessao()

  const fazer = async (acao: () => Promise<void>) => {
    setOcupado(true)
    setAviso('')
    try {
      await acao()
    } catch (e) {
      setAviso(T[ERROS[(e as Error).message] ?? 'falhou'])
    }
    setOcupado(false)
  }
  const salvar = async () => {
    if (await sincronizar()) location.reload()
    else setAviso(T.salvo)
  }
  const enviar = (e: FormEvent, criar: boolean) => {
    e.preventDefault()
    void fazer(async () => {
      if (!(await entrar(email.trim(), senha, criar))) return setAviso(T.confirme)
      setSenha('')
      await salvar()
    })
  }

  return (
    <>
      <CabecalhoTela titulo={T.titulo} onVoltar={onVoltar} />
      {eu ? (
        <div className="lista-botoes">
          <p>{eu.email}</p>
          <button type="button" disabled={ocupado} onClick={() => void fazer(salvar)}>{T.salvar}</button>
          <button type="button" disabled={ocupado} onClick={() => { sair(); setAviso('') }}>{T.sair}</button>
        </div>
      ) : (
        <form className="lista-botoes" onSubmit={(e) => enviar(e, false)}>
          <input type="email" required autoComplete="email" placeholder={T.email} aria-label={T.email} value={email} onChange={(e) => setEmail(e.target.value)} />
          <input type="password" required minLength={6} autoComplete="current-password" placeholder={T.senha} aria-label={T.senha} value={senha} onChange={(e) => setSenha(e.target.value)} />
          <button type="submit" disabled={ocupado}>{T.entrar}</button>
          <button type="button" disabled={ocupado} onClick={(e) => e.currentTarget.form?.reportValidity() && enviar(e, true)}>{T.criar}</button>
        </form>
      )}
      <p role="status">{aviso}</p>
      <p>{T.fica}</p>
    </>
  )
}
