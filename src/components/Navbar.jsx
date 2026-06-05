import React from 'react'
import logo from '/public/image/logo.svg'

const Navbar = () => {
  return (
    <>
    <header claclassNamess="header">
        <nav className="header-nav">
            <div className="container header-container">
                <a href="#">
                    <img src={logo} alt="" />
                </a>
                <ul className="header-list">
                    <li><a href="#" className="header-link">HOME PAGE</a></li>
                    <li><a href="#" className="header-link">CATEGORY</a></li>
                    <li><a href="#" className="header-link">ABOUT US</a></li>
                </ul>
            </div>
        </nav>
    </header>
    </>
  )
}

export default Navbar