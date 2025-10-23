import React from 'react'
import "../../StylesCSS/HomeCSS/OurAgents.css"
function OurAgents() {
    return (
        <section className='OurAgents-section'>
            <div className="OurAgents-toplevel">
                <span>_____ AGENTS _____</span>
                <h2>Our Agents</h2>
            </div>

            <div className="OurAgents-middlelevel">
                <div className="OurAgents-clients-con">
                    <div className="OurAgents-client">
                        <img src="https://preview.colorlib.com/theme/uptown/images/team-1.jpg" alt="" />
                        <div className="OurAgents-details">
                            <p>James Stallon</p>
                            <span>Listing — 10 Properties</span>
                        </div>
                    </div>
                    <div className="OurAgents-client">
                        <img src="https://preview.colorlib.com/theme/uptown/images/team-2.jpg" alt="" />
                        <div className="OurAgents-details">
                            <p>James Stallon</p>
                            <span>Listing — 10 Properties</span>
                        </div>
                    </div>
                    <div className="OurAgents-client">
                        <img src="https://preview.colorlib.com/theme/uptown/images/team-3.jpg" alt="" />
                        <div className="OurAgents-details">
                            <p>James Stallon</p>
                            <span>Listing — 10 Properties</span>
                        </div>
                    </div>
                    <div className="OurAgents-client">
                        <img src="https://preview.colorlib.com/theme/uptown/images/team-4.jpg" alt="" />
                        <div className="OurAgents-details">
                            <p>James Stallon</p>
                            <span>Listing — 10 Properties</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default OurAgents