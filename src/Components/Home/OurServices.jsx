import React from 'react'
import { PiPiggyBankLight } from "react-icons/pi";
import { BsWalletFill } from "react-icons/bs";
import { FaRegFileAlt } from "react-icons/fa";
import { GoRepoLocked } from "react-icons/go";
import "../../StylesCSS/HomeCSS/Ourservices.css"
function OurServices() {
  return (
   <section className="services-secion">
    <p>_______ OUR SERVICES _______</p>
    <h2>The smartest way to buy a home</h2>
    <div className="services-container">
        <div className="service">
            <div className="service-img"><PiPiggyBankLight style={{color:"#E86ED0",lineHeight:"78px" , fontSize:"60px", fontWeight:"400"}} /></div>
            <h3 className="service-h3">No Downpayment</h3>
            <p className='service-p'>A small river named Duden flows by their place and supplies it with the necessary regelialia.</p>
        </div>
        <div className="service">
            <div className="service-img"><BsWalletFill style={{color:"#E86ED0",lineHeight:"78px" , fontSize:"60px", fontWeight:"400"}}  /></div>
            <h3 className="service-h3">All Cash Offer</h3>
            <p className='service-p'>A small river named Duden flows by their place and supplies it with the necessary regelialia.</p>
        </div>
        <div className="service">
            <div className="service-img"><FaRegFileAlt style={{color:"#E86ED0",lineHeight:"78px" , fontSize:"60px", fontWeight:"400"}}  /></div>
            <h3 className="service-h3">Experts in Your Corner</h3>
            <p className='service-p'>A small river named Duden flows by their place and supplies it with the necessary regelialia.</p>
        </div>
        <div className="service">
            <div className="service-img"><GoRepoLocked style={{color:"#E86ED0",lineHeight:"78px" , fontSize:"60px", fontWeight:"400"}}  /></div>
            <h3 className="service-h3">Lokced in Pricing</h3>
            <p className='service-p'>A small river named Duden flows by their place and supplies it with the necessary regelialia.</p>
        </div>
    </div>
   </section>
  )
}

export default OurServices