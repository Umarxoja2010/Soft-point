import React from 'react'
import googleplay from "../imgs/google_play.png"
import appstore  from "../imgs/app_store.png"
import hero_img from "../imgs/hero_img.png"
import "../styles/hero.css"
function Hero() {
  return (
   <section className='hero'>
    <div className="container">
        <div className="hero_wrapper">
            <div className="hero_left">
                <h2>
            Develop Your Life With <span className='hero_h2_span'>One Step...</span>
                </h2>
                <p>Pushing the possibilities of the internet. Good for 
                the last software. Make it A software night.</p>
                <div className='hero_input'>
                <input placeholder='Enter your email' type="text"/>
                <button>Send</button>
                </div>
                <div className="hero_play">
                    <img src={googleplay} alt="" />
                    <img src={appstore} alt="" />
                </div>
            </div>
            <div className="hero_right">
                <img src={hero_img} alt="" />
            </div>
        </div>
    </div>
   </section>
  )
}

export default Hero
