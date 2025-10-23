import { useState } from 'react'
import './App.css'
import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";
import Home from './Pages/Home';
import Header from "./Components/Header"
import Footer from './Components/Footer';
import About from './Pages/About';
import Agent from './Pages/Agent';
import Services from './Pages/Services';
import Properties from './Pages/Properties';
import Blob from './Pages/Blog';
import Contact from './Pages/Contact';

const router = createBrowserRouter([
  {
    path: "/", element: <Lauout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "about", element: <About /> },
      { path: "agent", element: <Agent /> },
      { path: "services", element: <Services /> },
      { path: "properties", element: <Properties /> },
      { path: "blog", element: <Blob/> },
      { path: "contact", element: <Contact/> },

    ]
  },

])


function Lauout() {
  return (
    <>
      <Header></Header>
      <Outlet></Outlet>
      <Footer></Footer>

    </>
  )
}


function App() {

  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
