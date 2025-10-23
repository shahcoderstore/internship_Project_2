import React from 'react'
import AboutMain from '../Components/About/AboutMain'
import { CiMap } from "react-icons/ci";
import { BsEnvelope } from "react-icons/bs";
import { HiOutlineDevicePhoneMobile } from "react-icons/hi2";
import "../StylesCSS/ContactCSS/contact.css"
function Contact() {
    let currentpage = "Contact";
    return (
        <>
            <AboutMain currentpage={currentpage} />
            <section className='contact'>
                <div className="contact-info-con">
                    <div className="contact-info">
                        <CiMap style={{
                            fontWeight: "400",
                            color: "RGB(102, 102, 102)", fontSize: "30px", lineHeight: "20px",
                        }}></CiMap>
                        <span>Address:</span>
                        <p>198 West 21th Street, Suite 721 New York NY 10016</p>
                    </div>
                    <div className="contact-info">
                        <HiOutlineDevicePhoneMobile style={{
                            fontWeight: "400",
                            color: "RGB(102, 102, 102)", fontSize: "30px", lineHeight: "20px",
                        }}></HiOutlineDevicePhoneMobile>
                        <span>Phone:</span>
                        <p>+ 1235 2355 98</p>
                    </div>
                    <div className="contact-info">
                        <BsEnvelope style={{
                            fontWeight: "400",
                            color: "RGB(102, 102, 102)", fontSize: "30px", lineHeight: "20px",
                        }}></BsEnvelope>
                        <span>Email:</span>
                        <p>info@yoursite.com</p>
                    </div>
                </div>

                <div className="form-conainer">
                    <h2 className="heading">
                        If you got any questions <br />
                        please do not hesitate to send us a message
                    </h2>

                    <form action="">
                        <input type="text" placeholder='You Name' />
                        <input type="text" placeholder='Your Email' />
                        <input type="text" placeholder='Subject' />
                        <textarea name="" id="" placeholder='Message'></textarea>
                        <input type="button" value="Send Message" />

                    </form>
                </div>
            </section >


        </>
    )
}

export default Contact