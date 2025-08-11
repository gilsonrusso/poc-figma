import type { ReactNode } from 'react'

export type IUser = {
  email?: string
  token?: string
}

export type IAuthenticate = {
  email: string
  password: string
}

export type IContext = IUser & {
  authenticate: ({ email, password }: IAuthenticate) => Promise<void>
  logout: () => void
}

export type IAuthProvider = {
  children: ReactNode
}
