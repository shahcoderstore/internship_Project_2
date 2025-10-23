import React from 'react'

import AboutMain from '../Components/About/AboutMain'
import PeopleFirst from "../Components/Home/PeopleFirst"
import HappyClients from "../Components/Home/HappyClients"
function About() {
    let currentpage= "About";
  return (
    <section className='home_section'>
         <AboutMain currentpage={currentpage}></AboutMain>
         <PeopleFirst/>
         <HappyClients/>
        
       </section>
  )
}

export default About