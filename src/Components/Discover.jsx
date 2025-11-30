import React from 'react'
import "../styles/discover.css"
import rasm1 from "../imgs/ptichka.png"
import rasm2 from "../imgs/discover_img.png"
function Discover() {
  return (
<section>
    <div className="container">
<div className="discover_wrappper">
    <div className="discover_left">
        <h2>Discover & growth with analysis.</h2>
        <p className='discover_brak'>Software with new dimensions. The better future 
and information about the virtual world. 
</p>
<div className="discover_card">
    <img src={rasm1} alt="" />
    <p>Software with new dimensions the better.</p>
</div>
<div className="discover_card">
<img src={rasm1} alt="" />
    <p>Software with new dimensions the better.</p>
</div>
<div className="discover_card">
<img src={rasm1} alt="" />
    <p>Software with new dimensions the better.</p>
</div>
<div className="discover_card">
<img src={rasm1} alt="" />
    <p>Software with new dimensions the better.</p>
</div>
    </div>
    <div className="discover_right">
        <img src={rasm2} alt="" />
    </div>
</div>
    </div>
</section>
  )
}

export default Discover
