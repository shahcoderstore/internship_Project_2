import React from 'react'
import AboutMain from '../Components/About/AboutMain';
import OurServices from '../Components/Home/OurServices';
import WorkFlow from '../Components/Home/WorkFlow';

function Services() {
    let currentpage = "Services";
    return (
        <>
            <AboutMain currentpage={currentpage}></AboutMain>
            <OurServices> </OurServices>
            <WorkFlow/>

        </>
    )
}

export default Services