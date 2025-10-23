import React from 'react'
import { IoBedOutline } from "react-icons/io5";
import { GiBathtub } from "react-icons/gi";
import { GiFloorPolisher } from "react-icons/gi";
import  "../../StylesCSS/HomeCSS/ExclusiveOffer.css"
function ExclusiveOffer() {
    return (
        <section className='offer-section'>
            <p>_______ What we offer _______</p>
            <h2>Exclusive Offer For You</h2>
             <div className="offer-container">
                <div className="offer">
                    <img src="https://preview.colorlib.com/theme/uptown/images/work-1.jpg.webp" alt="" />
                    <div className="offerdetail">
                        <div className="prices">
                        <del>800,000</del> 
                        <p>$3,050/mo</p>
                        </div>
                        <div className="measurements">
                            <div><IoBedOutline style={{fontSize:"1.6rem"}}/>3 </div>
                            <div><GiBathtub style={{fontSize:"1.6rem"}}/> 2</div>
                            <div ><GiFloorPolisher style={{fontSize:"1.6rem"}}/>1,878 sqft</div>
                        </div>
                        <h3>The Blue Sky Home</h3>
                        <p>Oakland</p>
                        
                    </div>
                </div>
                <div className="offer">
                    <img src="https://preview.colorlib.com/theme/uptown/images/work-2.jpg.webp" alt="" />
                    <div className="offerdetail">
                        <div className="prices">
                        <del>800,000</del> <p>$3,050/mo</p>
                        </div>
                        <div className="measurements">
                            <div><IoBedOutline  style={{fontSize:"1.6rem"}}/> <span>3</span></div>
                            <div><GiBathtub style={{fontSize:"1.6rem"}}/> <span>2</span></div>
                            <div ><GiFloorPolisher style={{fontSize:"1.6rem"}}/> <span>1,878 sqft</span></div>
                        </div>
                        <h3>The Blue Sky Home</h3>
                        <p>Oakland</p>
                        
                    </div>
                </div>
                <div className="offer">
                    <img src="https://preview.colorlib.com/theme/uptown/images/work-3.jpg.webp" alt="" />
                    <div className="offerdetail">
                        <div className="prices">
                        <del>800,000</del> <p>$3,050/mo</p>
                        </div>
                        <div className="measurements">
                            <div><IoBedOutline style={{fontSize:"1.6rem"}}/> <span>3</span></div>
                            <div><GiBathtub style={{fontSize:"1.6rem"}}/> <span>2</span></div>
                            <div ><GiFloorPolisher style={{fontSize:"1.6rem"}}></GiFloorPolisher> <span>1,878 sqft</span></div>
                        </div>
                        <h3>The Blue Sky Home</h3>
                        <p>Oakland</p>
                        
                    </div>
                </div>

             </div>
        </section>
    )
}

export default ExclusiveOffer