import { api } from '../lib/axios'
import type { IAuthenticate } from '../types/auth'

type Response = {
  token: string
}

type TAuthService = {
  login: ({ email, password }: IAuthenticate) => Promise<{ data: Response }>
  logout: () => Promise<void>
}

export const AuthService: TAuthService = {
  login: async function ({ email, password }: IAuthenticate): Promise<{ data: Response }> {
    const response = await api.post<{ data: Response }>('login', { email, password })
    return response.data
  },
  logout: async function (): Promise<void> {
    const request = await api.post('logout')
    console.log(request.data)
  },
}
