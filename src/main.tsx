import FloatingLines from './components/FloatingLines.tsx'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'


createRoot(document.getElementById('main-app')!).render(
  <StrictMode>
    <App />
    <div
      style={
        {
          width: '100%',
          height: '100vh',
          position: 'fixed',
          top: 0,
          zIndex: -1
        }}>
      <FloatingLines
        enabledWaves={['top', 'middle', 'bottom']}
        lineCount={[5, 10, 5]}
        lineDistance={[40, 40, 40]}
        bendRadius={5.0}
        bendStrength={-0.5}
        interactive={true}
        parallax={true}
      />
    </div>
  </StrictMode>,
)
