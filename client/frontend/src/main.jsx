import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import Home from './Home.jsx'
import About from './About.jsx'
import CompotentA from './CompotentA.jsx'
import Form from './Form.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App  />,
    children: [
      {
        path: '/home', element: <Home />
      },
      {
        path: '/about', element: <About />
      },
      {
        path: '/login', element: <Form />
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
