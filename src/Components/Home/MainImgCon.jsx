import React from 'react'
import { CiSearch } from "react-icons/ci";
import { FaArrowDownLong } from "react-icons/fa6";
function MainImgCon() {
  return (
    <>
    <div className='boundry'>
      <div className="main-img-con">
        <div className="content-con">
          <h1>
            The Simplest
            <br />
            Way to Find Property
          </h1>
          <p>A small river named Duden flows by their place and supplies it with the necessary regelialia. It is a paradisematic country, in which roasted parts</p>
          <div className='input-con'>
            <input type="text" />
            <button><CiSearch style={{ fontSize: "1.7rem", textAlign: "center", color: "white" }} /></button>
          </div>
        </div>

      </div>
      <div className='arraow' ><FaArrowDownLong /></div>
      </div>
    </>
  )
}

export default MainImgCon