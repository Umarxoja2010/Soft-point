import React from 'react'
import "../styles/pricing.css"
import rasm2 from "../imgs/ptichka.png"
function Pricing() {
  return (
<section className='pricing'>
    <div className="container">
<h1>Best Pricing Plan</h1>
<h4>Empowering the Internet Generation. Driving the Communication Revolution. Technology at the speed of life. Empowered by Innovation.</h4>
<span className='pricing_span'>Save up to 40%</span>
<input type="range" className='pricing_input' />
<div className="pricing_wrapper">
    <div className="pricing_card">
        <span>BASIC PLAN</span>
        <h2>$0</h2>
        <div className="pricing_card_wrapper">
            <div className="pricing_card_wrapper_left">
                <img src={rasm2} alt="" />
            </div>
            <div className="pricing_card_wrapper_center">
            Limited Acess Library
            </div>
        </div>
        <div className="pricing_card_wrapper">
            <div className="pricing_card_wrapper_left">
                <img src={rasm2} alt="" />
            </div>
            <div className="pricing_card_wrapper_center">
            100+ HTML UI Elements
            </div>
        
        </div>
        <div className="pricing_card_wrapper">
            <div className="pricing_card_wrapper_left">
                <img src={rasm2} alt="" />
            </div>
            <div className="pricing_card_wrapper_center">
            Hotline Support 24/7
            </div>
           
        </div>
        <div className="pricing_card_wrapper">
            <div className="pricing_card_wrapper_left">
                <img src={rasm2} alt="" />
            </div>
            <div className="pricing_card_wrapper_center">
            API & extension support
            </div>
        </div>
        <button>Buy Plan</button>
    </div>
    <div className="pricing_card">
        <span>PREMIUM PLAN</span>
        <h2>$130</h2>
        <div className="pricing_card_wrapper">
            <div className="pricing_card_wrapper_left">
                <img src={rasm2} alt="" />
            </div>
            <div className="pricing_card_wrapper_center">
            Limited Acess Library
            </div>
       
        </div>
        <div className="pricing_card_wrapper">
            <div className="pricing_card_wrapper_left">
                <img src={rasm2} alt="" />
            </div>
            <div className="pricing_card_wrapper_center">
            100+ HTML UI Elements
            </div>
        
        </div>
        <div className="pricing_card_wrapper">
            <div className="pricing_card_wrapper_left">
                <img src={rasm2} alt="" />
            </div>
            <div className="pricing_card_wrapper_center">
            Hotline Support 24/7
            </div>
         
        </div>
        <div className="pricing_card_wrapper">
            <div className="pricing_card_wrapper_left">
                <img src={rasm2} alt="" />
            </div>
            <div className="pricing_card_wrapper_center">
            API & extension support
            </div>
        
        </div>
        <button>Buy Plan</button>
    </div>
    <div className="pricing_card">
        <span>ULTIMATE PLAN</span>
        <h2>$210</h2>
        <div className="pricing_card_wrapper">
            <div className="pricing_card_wrapper_left">
                <img src={rasm2} alt="" />
            </div>
            <div className="pricing_card_wrapper_center">
            Limited Acess Library
            </div>
       
        </div>
        <div className="pricing_card_wrapper">
            <div className="pricing_card_wrapper_left">
                <img src={rasm2} alt="" />
            </div>
            <div className="pricing_card_wrapper_center">
            100+ HTML UI Elements
            </div>
         
        </div>
        <div className="pricing_card_wrapper">
            <div className="pricing_card_wrapper_left">
                <img src={rasm2} alt="" />
            </div>
            <div className="pricing_card_wrapper_center">
            Hotline Support 24/7
            </div>
          
        </div>
        <div className="pricing_card_wrapper">
            <div className="pricing_card_wrapper_left">
                <img src={rasm2} alt="" />
            </div>
            <div className="pricing_card_wrapper_center">
            API & extension support
            </div>
         
        </div>
        <button>Buy Plan</button>
    </div>
</div>
    </div>
</section>
  )
}

export default Pricing
