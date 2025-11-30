import React from 'react'
import rellam1 from "../imgs/google.png"
import rellam2 from "../imgs/avast.png"
import rellam3 from "../imgs/ebay.png"
import rellam4 from "../imgs/paypal.png"
import rellam5 from "../imgs/hubspote.png"
import "../styles/reklama.css"
function Relklama() {
  return (
   <section>
    <div className="container">
        <div className="reklama_wrapper">
            <img src={rellam1} alt="" />
            <img src={rellam2} alt="" />
            <img src={rellam3} alt="" />
            <img src={rellam4} alt="" />
            <img src={rellam5} alt="" />
        </div>
    </div>
   </section>
  )
}

export default Relklama
