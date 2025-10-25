import React from 'react'
import './Navbar.css'
const Navbar = () => {
  return (
    <div className='navbar'>
      <img src='images/navbar/logo.svg'/>
      <ul>
        <li><a href='#'>Equipment</a></li>
        <li><a href='#'>About us</a></li>
        <li><a href='#'>Blog</a></li>
      </ul>
      <button><img src='images/navbar/account.svg'/>Account</button>
    </div>
  )
}

export default Navbar
