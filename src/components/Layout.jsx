import React from 'react'
import Header from './Header/Header.jsx'
import Footer from './Footer/Footer.jsx'
import { Outlet } from 'react-router-dom'
import BurgerMenu from './Home/BurgerMenu/BurgerMenu.jsx'

function Layout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <BurgerMenu />
      
    </>
  )
}

export default Layout