import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { createContext } from 'react'
import { ThemeContext } from './components/ThemeContext.jsx'

export const UserContext = createContext(null)
let username = "xyz";

createRoot(document.getElementById('root')).render(
  // <UserContext value={username}>
  //   <App />
  // </UserContext>

  <ThemeContext>
    <App/>
  </ThemeContext>
)
