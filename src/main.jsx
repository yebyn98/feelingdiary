import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  //현재 브라우저를 불러옴
  <BrowserRouter> 
    <App />
    </BrowserRouter>
)
