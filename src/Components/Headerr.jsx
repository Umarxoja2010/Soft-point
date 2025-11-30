import React from 'react'
import header_logo from "../imgs/header_logo.png"
import "../styles/header.css"
function Headerr() {
  return (
    <header>
    <div className="container">
      <div className="header_wrapper">
        <div className="header_left">
      <img src={header_logo} alt="" />
        </div>
        <div className="header_center">
<ul>
  <li>Feature</li>
  <li>Download</li>
  <li>Pricing</li>
</ul>
        </div>
        <div className="header_right">
          <button className='header_right_btn1'>Login</button>
          <button className='header_right_btn2'>Sign up</button>
        </div>
      
      </div>
    </div>
</header>
  )
}

export default Headerr
