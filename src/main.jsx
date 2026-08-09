import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider,createBrowserRouter } from 'react-router-dom'
import { Signup } from "./components/signup-form";
import { Login } from './components/login';
import { Dashboard } from './components/Dashboard';
import './index.css'
// import {App} from './App.jsx'

const routers=createBrowserRouter(
  [
    {
      path:"/",
      element:<Signup/>
    },

    {
      path:"/login",
      element:<Login/>
    },

    {
      path:"/dashboard",
      element:<Dashboard/>
    }
  ]
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={routers}/>
  </StrictMode>,
)
