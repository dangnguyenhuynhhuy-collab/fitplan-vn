import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { AppProvider } from './store/AppProvider'
import { CloudProvider } from './store/CloudProvider'
import { TimerProvider } from './store/TimerProvider'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppProvider>
      <CloudProvider>
        <TimerProvider>
          <App />
        </TimerProvider>
      </CloudProvider>
    </AppProvider>
  </StrictMode>,
)
