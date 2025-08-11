import { ThemeProvider } from '@mui/material'
import { theme } from '../layout/theme'
import { AuthProvider } from './AuthContext'

export const AppProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <ThemeProvider theme={theme} noSsr>
      <AuthProvider>{children}</AuthProvider>
    </ThemeProvider>
  )
}
