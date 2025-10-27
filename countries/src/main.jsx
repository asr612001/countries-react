import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import Contact from './Contact.jsx'
import Home from './Home.jsx'
import Header from '../components/Header.jsx'
import Error from './Error.jsx'
import CountryDetail from '../components/CountryDetail.jsx'
const router =  createBrowserRouter([
  {
    path: "/",
    element:<App />,
    errorElement:<Error/>,
    children:[

      {
        path: "/",
        element: <Home/>,
      },
      {
        path: "/contact",
        element: <Contact/>,
      },
      {
        path: "/:country",
        element: <CountryDetail/>,
      },
    ]
  },
])




createRoot(document.getElementById('root')).render(
  <>
    <RouterProvider router= {router}/>
  </>,
)
