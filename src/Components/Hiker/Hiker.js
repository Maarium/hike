import React from 'react'
import './Hiker.css'
const Hiker = () => {
  return (
    <>
        <div className='hiker-container'>
        <div className='hiker-left'>
            <p id='counting'>01</p>
            <div className='card-text'>
            <p id='yellow-title'><img src='images/hiker/line.svg'/>GEt Started</p>
            <h1>What level of  hiker are you?</h1>
            <p id='desc'>Determining what level of hiker you are can be an important tool when planning future hikes. This hiking level guide will help you plan hikes according to different hike ratings set by various websites like All Trails and Modern Hiker. What type of hiker are you – novice, moderate, advanced moderate, expert, or expert backpacker? </p>
            <button id='read'>read more<img src='images/hiker/arrow.svg'/></button>
            </div>
        </div>
      <div className='hiker-right'>
        <img src='images/hiker/hike.svg'/>
      </div>
      
    </div>
    <div className='hiker-container'>
      <div className='hiker-right'>
        <img src='images/hiker/boy.svg'/>
      </div>
        <div className='hiker-left'>
            <p id='counting'>02</p>
            <div className='card-text'>
            <p id='yellow-title'><img src='images/hiker/line.svg'/>Hiking Essentials</p>
            <h1>Picking the right Hiking Gear!</h1>
            <p id='desc'>The nice thing about beginning hiking is that you don’t really need any special gear, you can probably get away with things you already have.
Let’s start with clothing. A typical mistake hiking beginners make is wearing jeans and regular clothes, which will get heavy and chafe wif they get sweaty or wet. </p>
            <button id='read'>read more<img src='images/hiker/arrow.svg'/></button>
            </div>
        </div>    
    </div>
    <div className='hiker-container'>
        <div className='hiker-left'>
            <p id='counting'>03</p>
            <div className='card-text'>
            <p id='yellow-title'><img src='images/hiker/line.svg'/>where you go is the key</p>
            <h1>Understand Your Map & Timing</h1>
            <p id='desc'>To start, print out the hiking guide and map. If it’s raining, throw them in a Zip-Lock bag. Read over the guide, study the map, and have a good idea of what to expect. I like to know what my next landmark is as I hike. For example, I’ll read the guide and know that say, in a mile, I make a right turn at the junction.. </p>
            <button id='read'>read more<img src='images/hiker/arrow.svg'/></button>
            </div>
        </div>
      <div className='hiker-right'>
        <img src='images/hiker/watch.svg'/>
      </div>
      
    </div>
    </>

  )
}

export default Hiker
