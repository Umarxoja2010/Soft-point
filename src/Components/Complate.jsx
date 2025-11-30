import React from 'react'
import rasm1 from "../imgs/settings.png"
import rasm2 from "../imgs/user 1.png"
import rasm3 from "../imgs/shield 1.png"
import rasm4 from "../imgs/coding 1.png"
import "../styles/complate.css"
function Complate() {
  return (
    <section>
        <div className="container">
            <div className="complate_wrapper">
                <div className="complate_left">
                    <div className="complate_left_card">
                        <div className='complate_left_card_img1'>
                        <img  src={rasm1} alt="" />
                        </div>
                        <h5>Easy Settings</h5>
                        <p>A complete about-face in
                        core economic amsterday bilamco progressive.</p>
                    </div>
                    <div className="complate_left_card">
                        <div className='complate_left_card_img2'>
                        <img  src={rasm2} alt="" />
                        </div>
                        <h5>User Friendly</h5>
                        <p>A complete about-face in
                        core economic amsterday bilamco progressive.</p>
                    </div>
                    <div className="complate_left_card">
                        <div className='complate_left_card_img3'>
                        <img  src={rasm3} alt="" />
                        </div>
                        <h5>Full secured</h5>
                        <p>A complete about-face in
                        core economic amsterday bilamco progressive.</p>
                    </div>
                    <div className="complate_left_card">
                        <div className='complate_left_card_img4'>
                        <img  src={rasm4} alt="" />
                        </div>
                        <h5>Clean Code</h5>
                        <p>A complete about-face in
                        core economic amsterday bilamco progressive.</p>
                    </div>
                </div>
                <div className="complate_right">
                    <h3>A complete software solution for you.</h3>
                    <p>The source of powerful qorld and making future sure. Its a  straight forward software.</p>
                    <p>Where possibilities are made possible. We must have expand Possibilities of better tomorrow. The directly secure of your network deliveing  services.</p>
                    <div>
                    <button>Learn more</button>
                    <span>Ask?</span>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default Complate
