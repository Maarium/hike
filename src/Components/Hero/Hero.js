import React from 'react'
import './Hero.css'
const Hero = () => {
  return (
    <div className='hero-section'> 
    <div className='hero-container'> 
      <div className='hero-left'>
        <p>Follow us</p>
        <img src='images/hero/insta.svg'/>
        <img src='images/hero/twitter.svg'/>
      </div>
      <div className='hero-center'>
        <p><img src='images/hero/hr.svg'/>A Hiking guide</p>
        <h1>Be prepared for the Mountains and beyond!</h1>
        <button>scroll down<img src='images/hero/down.svg'/></button>
      </div>
      <div className='hero-right'>
        <div className='hero-right-levels'>
       <p>Start</p>
       <p>01</p>
       <p>02</p>
       <p>03</p>
       </div>
       <div className='hero-right-image'>
        <img src='images/hero/vbar.svg'/>
       </div>
      </div>
     </div>
     </div>
  )
}

export default Hero
