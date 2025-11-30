import React from 'react'
import "../styles/softwere.css"
import rasm1 from "../imgs/notebook.png"
function Softwere() {
  return (
<section>
    <div className="container">
<div className="softwere_wrapper">
    <div className="softwere_left">
        <h2>Get our software</h2>
        <p>The source of powerful qorld and making your future sure. It’s a  straight forward software for you.</p>
        <p>The source of powerful qorld and making future sure. Its a  straight forward software. Paired with dynamic image of the actual tool and the performance.</p>
        <button>Download now</button>
    </div>
    <div className="softwere_right">
        <img src={rasm1} alt="" />
    </div>
</div>
    </div>
</section>
  )
}

export default Softwere
