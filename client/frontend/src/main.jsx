import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import Home from './Home.jsx'
import About from './About.jsx'
import CompotentA from './CompotentA.jsx'
import Form from './Form.jsx'
import AuthProvider from './context/AuthProvider.jsx'
import Login from './Login.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: (<AuthProvider> 
          <App  /> 
      </AuthProvider>),
    children: [
      {
        path: '/home', element: <Home />
      },
      {
        path: '/about', element: <About />
      },
      {
        path: '/login', element: <Form />
      },
      {
        path: '/auth/login', element: <Login />
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
