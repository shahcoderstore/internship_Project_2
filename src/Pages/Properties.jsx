import React from 'react'
import AboutMain from '../Components/About/AboutMain'
import PropertiesCon from '../Components/Properties/PropertiesCon'

function Properties() {
    let currentpage = "Propeties"
    return (
        <>
            <AboutMain currentpage={currentpage}></AboutMain>
            <PropertiesCon/>

        </>
    )
}

export default Properties