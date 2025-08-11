import { redirect } from 'react-router-dom'
import { getUserLocalStorage } from '../../utils/authLocalStorage'

export const authLoader = () => {
  const user = getUserLocalStorage()

  console.log(user)

  if (!user) {
    // Se o token não existir, redireciona o usuário para a página de login
    // 'replace: true' garante que a URL atual não seja adicionada ao histórico de navegação
    return redirect('login')
  }

  // Se o token existir, a função retorna null ou os dados necessários, permitindo a navegação
  return null
}
