import React from 'react'
import RecentBlog from '../Components/Home/RecentBlog'
import AboutMain from '../Components/About/AboutMain'
import BlogContainer from "../Components/Blog/BlogContainer"
function Blog() {
    let currentpage = "Blog"

    return (
        <>
            <AboutMain currentpage={currentpage}></AboutMain>
            {/* <RecentBlog></RecentBlog> */}
            <BlogContainer></BlogContainer>
        </>
    )
}

export default Blog