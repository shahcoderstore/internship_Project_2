import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import "../StylesCSS/Header.css";
import { IoMdMenu } from "react-icons/io";
function Header() {
    let [toggle, Settoggle] = useState(false)
    function handlertoggle() {

        Settoggle((prev) => !prev);

    }
    return (
        <section className='sec_header' style={{
            height: toggle ? "300px" : "80px",
            alignItems: toggle ? "start" : "center"
        }}>
            <div className="left_side_header">
                <NavLink to={"/"} className="name" >Uptown</NavLink>
            </div>
            <div className={`right_side_header ${toggle && "active"}`} >
                <NavLink to={"/"} className={({ isActive }) => isActive ? "links active-link" : "links"}>Home</NavLink>
                <NavLink to={"/about"} className={({ isActive }) => isActive ? "links active-link" : "links"}>About</NavLink>
                <NavLink to={"/agent"} className={({ isActive }) => isActive ? "links active-link" : "links"}>Agent</NavLink>
                <NavLink to={"/services"} className={({ isActive }) => isActive ? "links active-link" : "links"}>Services</NavLink>
                <NavLink to={"/properties"} className={({ isActive }) => isActive ? "links active-link" : "links"}>Properties</NavLink>
                <NavLink to={"/blog"} className={({ isActive }) => isActive ? "links active-link" : "links"}>Blog</NavLink>
                <NavLink to={"/contact"} className={({ isActive }) => isActive ? "links active-link" : "links"}>Contact</NavLink>

            </div>
            <button className='toggle' onClick={handlertoggle}><IoMdMenu className='menu' />Menu</button>
        </section>
    )
}

export default Header