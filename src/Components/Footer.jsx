import React from 'react'
import "../styles/footer.css"
function Footer() {
  return (
<footer className='footer'>
    <div className="container">
        <div className="newfooter_wrap">
            <div className="footer_card1">
                <h3>SOFT POINT</h3>
                <p>Software with new look. Live the life that you expect.</p>
            </div>
        <div className="footer_wrapper">
            <div className="footer_card">
                <h5>Useful link</h5>
                <span>Behance </span>
                <span>Dribbble </span>
            </div>
            <div className="footer_card">
                <h5>Support</h5>
                <span>Conditions </span>
                <span>Privecy and policy </span>
            </div>
            <div className="footer_card">
                <h5>Contact us</h5>
                <span>(773) 217-8810 </span>
                <span>Downers Grove, IL 60515</span>
            </div>
        </div>
        </div>
    </div>
</footer>
  )
}

export default Footer
