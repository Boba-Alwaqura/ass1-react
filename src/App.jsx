import './App.css'
import Home from './Component/Home/Home'
import About from './Component/About/About'
import "bootstrap/dist/css/bootstrap.min.css";
import '@fortawesome/fontawesome-free/css/all.min.css'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Notfound from './Component/Notfound/Notfound'
import Layout from './Component/Layout/Layout'
import Portfolio from './Component/Portfolio/Portfolio'
import Contact from './Component/Contact/Contact'

const routers = createBrowserRouter([
  {
    path: '/', element: <Layout/>, children: [
  { index: true, element: <Home /> },
  { path: 'about', element: <About /> },
  { path: 'portfolio', element: <Portfolio/> },
  { path: 'contact', element: <Contact />},
  { path: '*', element: <Notfound /> }
]

  }
]) 

export default function App() {

return (
  <>
    <RouterProvider router={routers}></RouterProvider>
  </>
)



}