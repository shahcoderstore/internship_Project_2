import React from 'react'
import "../StylesCSS/footer.css"
function Footer() {
    return (
        <section className='Footer-section'>
            <div className="Footer-top">
                <div className="Footer-con">
                    <h2>Uptown</h2>
                    <p>Far far away, behind the word mountains, far from the countries.</p>
                </div>
                <div className="Footer-con">
                    <h2>Community</h2>
                    <div className="items">
                        <p>Search Properties</p>
                        <p>For Agents</p>
                        <p>Reviews</p>
                        <p>FAQs</p>
                    </div>
                </div>
                <div className="Footer-con">
                    <h2>About Us</h2>
                    <div className="items">
                        <p>Our Story</p>
                        <p>Meet the team</p>
                        <p>Careers</p>

                    </div>
                </div>
                <div className="Footer-con">
                    <h2>Company</h2>
                    <div className="items">
                        <p>About Us</p>
                        <p>Press</p>
                        <p>Contact</p>
                        <p>Careers</p>
                    </div>
                </div>
                <div className="Footer-con">
                    <h2>Have a Questions?</h2>
                    <div className="items">
                        <p>	203 Fake St. Mountain View, San Francisco, California, USA</p>
                        <p>+2 392 3929 210</p>
                       
                    </div>
                </div>
            </div>
            <div className="Footer-down">
                <p>Copyright ©2025 All rights reserved | This template is made with  by Colorlib</p>
            </div>
        </section>
    )
}

export default Footer