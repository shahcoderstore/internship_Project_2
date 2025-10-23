import React from 'react'
import "../../StylesCSS/HomeCSS/PeopleFirst.css"
function PeopleFirst() {
    return (
        <section className='PeopleFirst-section'>
            <div className="PeopleFirst-top">
                <div className="PeopleFirst-left">
                    <img src="https://preview.colorlib.com/theme/uptown/images/about.jpg" alt="" srcset="" />
                </div>
                <div className="PeopleFirst-right">
                    <h2>We Put People First.</h2>
                    <p>A small river named Duden flows by their place and supplies it with the necessary regelialia. It is a paradisematic country, in which roasted parts of sentences fly into your mouth.</p>
                    <p>On her way she met a copy. The copy warned the Little Blind Text, that where it came from it would have been rewritten a thousand times and everything that was left from its origin would be the word "and" and the Little Blind Text should turn around and return to its own, safe country. But nothing the copy said could convince her and so it didn’t take long until a few insidious Copy Writers ambushed her, made her drunk with Longe and Parole and dragged her into their agency, where they abused her for their.</p>

                </div>
            </div>
            <div className="PeopleFirst-down">
                <div className="PeopleFirst-down-item">
                    <strong>305</strong>
                    <span>Area <br />
                        Population</span>
                </div>
                <div className="PeopleFirst-down-item">
                    <strong>1,090</strong>
                    <span>Total <br />
                        Properties</span>
                </div>
                <div className="PeopleFirst-down-item">
                    <strong>209</strong>
                    <span>Average <br />
                        House</span>

                </div>
                <div className="PeopleFirst-down-item">
                    <strong>67</strong>
                    <span>Total <br />
                        Branches</span>
                </div>
            </div>
        </section>
    )
}

export default PeopleFirst