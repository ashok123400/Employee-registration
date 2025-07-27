import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import Register1 from './Register1.jsx'
import 'antd/dist/reset.css'; 
import Fetchapi from './api/Fetchapi'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<App />} />
      <Route path="/register" element={<Register1 />} />
      
      <Route path="/register/:id" element={<Register1 />} />
      <Route path='/users' element={<Fetchapi />} />
    </Routes>
    </BrowserRouter>
    
  </StrictMode>,
)
