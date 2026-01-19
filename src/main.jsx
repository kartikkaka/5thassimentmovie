
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {QueryCliente, QueryClienteProvider } from "@tanstack/react-query"

createRoot(document.getElementById('root')).render(
  <QueryClienteRoot client = {QueryCliente}>

    <App />
  
  </QueryClienteRoot>
);
