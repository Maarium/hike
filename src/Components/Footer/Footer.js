import React from 'react'
import './Footer.css'
const Footer = () => {
  return (
    <div className='footer-container'>
      <div className='foot-one'>
        <div className='foot-logo-text'>
        <img src='images/footer/footlogo.svg'/>
        <p>Get out there & discover your next slope, mountain & destination!</p>
        </div>
        <div className='copy'>
        <p>Copyright 2019 MNTN, Inc. Terms & Privacy</p>
        </div>
      </div>
      <div className='two-three'>
      <div className='foot-two'>
        <p id='foot-two-head'>More on The Blog</p>
        <p>About MNTN</p>
        <p>Contributors & Writers</p>
        <p>Write For Us</p>
        <p>Contact Us</p>
        <p>Privacy Policy</p>

      </div>
      <div className='foot-three'>
        <p id='foot-two-head'>More on MNTN</p>
        <p>The Team</p>
        <p>Jobs</p>
        <p>Press</p>
      </div>
      </div>
    </div>
  )
}

export default Footer
