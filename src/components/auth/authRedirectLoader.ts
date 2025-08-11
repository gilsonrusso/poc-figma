// src/loaders/authRedirectLoader.ts
import { redirect } from 'react-router-dom'
import { getUserLocalStorage } from '../../utils/authLocalStorage'

export const authRedirectLoader = () => {
  const user = getUserLocalStorage()

  if (user) {
    // Se o token existir, redireciona o usuário para a página principal
    return redirect('/')
  }

  // Se não houver token, a navegação prossegue normalmente para o login
  return null
}
