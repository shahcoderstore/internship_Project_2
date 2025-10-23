import React from 'react'
import "../StylesCSS/HomeCSS/Home.css"
import MainImgCon from '../Components/Home/MainImgCon'
import OurServices from '../Components/Home/OurServices'
import ExclusiveOffer  from '../Components/Home/ExclusiveOffer'
import WorkFlow  from '../Components/Home/WorkFlow'
import PeopleFirst  from '../Components/Home/PeopleFirst'
import HappyClients from '../Components/Home/HappyClients'
import OurAgents from '../Components/Home/OurAgents'
import RecentBlog from '../Components/Home/RecentBlog'

function Home() {
  return (
    <section className='home_section'>
      <MainImgCon></MainImgCon>
      <OurServices> </OurServices>
      <ExclusiveOffer></ExclusiveOffer>
      <WorkFlow/>
      <PeopleFirst/>
      <HappyClients/>
      <OurAgents></OurAgents>
      <RecentBlog></RecentBlog>
    </section>
  )
}

export default Home