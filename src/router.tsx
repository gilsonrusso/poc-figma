import { lazy, Suspense } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import App from './App'
import { authLoader } from './components/auth/authLoader'
import { authRedirectLoader } from './components/auth/authRedirectLoader'
import Loading from './components/Loading'
import Login from './pages/Login'

const DashboardPage = lazy(() => import('./pages/Dashboard'))
const HomePage = lazy(() => import('./pages/Home'))

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <Login />,
    loader: authRedirectLoader,
  },
  {
    path: '/',
    element: <App />,
    loader: authLoader,
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<Loading />}>
            <DashboardPage />
          </Suspense>
        ),
      },
      {
        path: 'edit/:projectId',
        element: (
          <Suspense fallback={<Loading />}>
            <HomePage />
          </Suspense>
        ),
      },
    ],
  },
])
