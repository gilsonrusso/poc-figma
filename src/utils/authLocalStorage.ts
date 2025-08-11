import type { IUser } from '../types/auth'

function setUserLocalStorage(user: IUser | null) {
  localStorage.setItem('u', JSON.stringify(user))
}

function removeUserLocalStorage() {
  localStorage.removeItem('u')
}

function getUserLocalStorage(): IUser | null {
  const user = localStorage.getItem('u')
  return user ? JSON.parse(user) : null
}

export { getUserLocalStorage, removeUserLocalStorage, setUserLocalStorage }
