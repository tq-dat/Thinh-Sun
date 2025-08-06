import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { store } from '@/store/store'
import { Provider } from 'react-redux'
import { createBrowserRouter, RouterProvider } from 'react-router'
import { ErrorBoundary } from 'react-error-boundary'
import { Fallback } from '@/components/Fallback'

//Pages
import { HomePage } from './pages/HomePage'

const router = createBrowserRouter([
  {
    path: '/',
    Component: HomePage,
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary
      FallbackComponent={Fallback}
      onError={(error, info) => {
        // Log the error to an error reporting service
        console.error('Error caught by root ErrorBoundary:', error, info)
      }}
    >
      <Provider store={store}>
        <RouterProvider router={router} />
      </Provider>
    </ErrorBoundary>
  </StrictMode>
)
