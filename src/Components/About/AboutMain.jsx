import React from 'react'
import { FaArrowDownLong } from 'react-icons/fa6'
import "../../StylesCSS/AboutCSS/AboutMain.css"
import { IoIosArrowForward } from "react-icons/io";
function AboutMain({ currentpage}) {
    return (
        <div className='boundry'>
            <div className="main-img-con">
                <div className="content-con">
                    <div className='intro'>  
                        <span>HOME<IoIosArrowForward style={{width:"auto"}}></IoIosArrowForward></span>
                        <span>{currentpage.toUpperCase()} <IoIosArrowForward style={{width:"auto"}}></IoIosArrowForward></span>
                    </div>

                    <h1>{currentpage}</h1>
                </div>

            </div>
            <div className='arraow' ><FaArrowDownLong /></div>
        </div>
    )
}

export default AboutMain