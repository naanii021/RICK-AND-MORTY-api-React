import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import Home from './pages/home.jsx';
import Personajes from './pages/Personajes.jsx';
import PersonajesAuto from './pages/PersonajesAuto.jsx';
import {createBrowserRouter, RouterProvider} from "react-router-dom";

 // enrutar elementos con librerias
const router = createBrowserRouter([     
  {
    path: '/',
    element: <Home/>
  },
  {
    path: '/Personajes',
    element: <Personajes/>,
  },
  {
    path: '/PersonajesAuto',
    element: <PersonajesAuto/>,
  }
]); 

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/> 
  </StrictMode>,
)
