import React from 'react'
import AboutMain from '../Components/About/AboutMain'
import Agents from '../Components/Agent/Agents'

function Agent() {
  let currentpage = "Agent"
  return (
    <>
      <AboutMain currentpage={currentpage}></AboutMain>
      <Agents></Agents>
    </>

  )
}

export default Agent