import React from 'react'
import "../../StylesCSS/HomeCSS/WorkFlow.css"
function WorkFlow() {
    return (
        <section className='workFlow-section'>
            <div className="leftcon">
                <div className="leftdetailCon">
                    <div>
                        <p>_____ WORK FLOW _____</p>
                        <h2>How it works</h2>
                    </div>

                    <div className="workflow-detail-con">
                        <div className='workflow-details'>
                            <div>01</div>
                            <h3>Evaluate Property</h3>
                            <p>A small river named Duden flows by their place and supplies it with the necessary regelialia.</p>

                        </div>
                        <div className='workflow-details'>
                            <div>02</div>
                            <h3>Meet Your Agent</h3>
                            <p>A small river named Duden flows by their place and supplies it with the necessary regelialia.</p>

                        </div>
                        <div className='workflow-details'>
                            <div>03</div>
                            <h3>Close the Deal</h3>
                            <p>A small river named Duden flows by their place and supplies it with the necessary regelialia.</p>

                        </div>
                        <div className='workflow-details'>
                            <div>04</div>
                            <h3>Have Your Property</h3>
                            <p>A small river named Duden flows by their place and supplies it with the necessary regelialia.</p>

                        </div>
                    </div>
                </div>
            </div>
            <div className="rightcon">
                <img src="https://preview.colorlib.com/theme/uptown/images/bg_2.jpg" alt="" srcset="" />
            </div>
        </section>
    )
}

export default WorkFlow