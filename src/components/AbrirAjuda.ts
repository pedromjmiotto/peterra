import { createContext } from 'react'

// Abre a ajuda guardando a tela atual, para o botão voltar dela (App define).
export const AbrirAjudaContext = createContext<() => void>(() => {})
