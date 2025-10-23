import React, { useState } from 'react'
import "../../StylesCSS/HomeCSS/HappyClients.css"
function HappyClients() {
    const [value, setValue] = useState('30');
    const [activebtn, setActivebtn] = useState(value == 30 ? 1 : "");


    function handlerbutton(e) {
        console.log(e.target.name);
        if (e.target.name == "1") {
            setValue(30);
            setActivebtn(e.target.name)
        } else if (e.target.name == "2") {
            setValue(-800);
            setActivebtn(e.target.name)
        } else if (e.target.name == "3") {
            setValue(-1650);
            setActivebtn(e.target.name)
        }
        else if (e.target.name == "4") {
            setValue(-2100);
            setActivebtn(e.target.name)
        }

    }
    return (
        <section className='HappyClients-section'>
            <div className="HappyClients-top">
                <span>______ Testimonial ______</span>
                <h2>Happy Clients</h2>
            </div>
            <div className="HappyClients-bottom">
                <div className="HappyClients-wrapper" style={{ transform: `translateX(${value}px)` }}>
                    <div className="HappyClients-client">
                        <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.</p>
                        <div className="HappyClients-profile">
                            <img src="https://preview.colorlib.com/theme/uptown/images/person_1.jpg.webp" alt="" srcset="" />

                            <div className="name-con">
                                <p>Roger Scott</p>
                                <span>Marketing Manager</span>
                            </div>
                        </div>
                    </div>
                    <div className="HappyClients-client">
                        <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.</p>
                        <div className="HappyClients-profile">
                            <img src="https://preview.colorlib.com/theme/uptown/images/person_2.jpg.webp" alt="" srcset="" />

                            <div className="name-con">
                                <p>Roger Scott</p>
                                <span>Marketing Manager</span>
                            </div>
                        </div>
                    </div>
                    <div className="HappyClients-client">
                        <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.</p>
                        <div className="HappyClients-profile">
                            <img src="https://preview.colorlib.com/theme/uptown/images/person_3.jpg.webp" alt="" srcset="" />

                            <div className="name-con">
                                <p>Roger Scott</p>
                                <span>Marketing Manager</span>
                            </div>
                        </div>
                    </div>
                    <div className="HappyClients-client">
                        <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.</p>
                        <div className="HappyClients-profile">
                            <img src="https://preview.colorlib.com/theme/uptown/images/person_1.jpg.webp" alt="" srcset="" />

                            <div className="name-con">
                                <p>Roger Scott</p>
                                <span>Marketing Manager</span>
                            </div>
                        </div>
                    </div>
                    <div className="HappyClients-client">
                        <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.</p>
                        <div className="HappyClients-profile">
                            <img src="https://preview.colorlib.com/theme/uptown/images/person_3.jpg.webp" alt="" srcset="" />

                            <div className="name-con">
                                <p>Roger Scott</p>
                                <span>Marketing Manager</span>
                            </div>
                        </div>
                    </div>
                    <div className="HappyClients-client">
                        <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.</p>
                        <div className="HappyClients-profile">
                            <img src="https://preview.colorlib.com/theme/uptown/images/person_2.jpg.webp" alt="" srcset="" />

                            <div className="name-con">
                                <p>Roger Scott</p>
                                <span>Marketing Manager</span>
                            </div>
                        </div>
                    </div>
                    <div className="HappyClients-client">
                        <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.</p>
                        <div className="HappyClients-profile">
                            <img src="https://preview.colorlib.com/theme/uptown/images/person_3.jpg.webp" alt="" srcset="" />

                            <div className="name-con">
                                <p>Roger Scott</p>
                                <span>Marketing Manager</span>
                            </div>
                        </div>
                    </div>
                    <div className="HappyClients-client">
                        <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.</p>
                        <div className="HappyClients-profile">
                            <img src="https://preview.colorlib.com/theme/uptown/images/person_2.jpg.webp" alt="" srcset="" />

                            <div className="name-con">
                                <p>Roger Scott</p>
                                <span>Marketing Manager</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>


            <div className="button-container" onClick={handlerbutton}>
                <button type="button" className={activebtn == 1 && "active"} name='1'></button>
                <button type="button" className={activebtn == 2 && "active"} name='2'></button>
                <button type="button" className={activebtn == 3 && "active"} name='3'></button>
                <button type="button" className={activebtn == 4 && "active"} name='4'></button>
            </div>
        </section>
    )
}

export default HappyClients