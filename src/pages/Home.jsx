import React from 'react'
import Section1 from '../components/section1'
import Section2 from '../components/section2'
import Section3 from '../components/section3'
import Section4 from '../components/Section4'
import Section5 from '../components/Section5'

const Home = () => {
    return (
        <div>
            <Section1 />
            <Section2 />
            <Section3 />
            <Section4 heading1={'Latest from the Blog'} />
            <Section4 heading1={'Explore by Topic'} />
            <Section4 heading1={'Latest in Web Engineering'} />
            <Section4 heading1={'Latest in AI & Innovation'} />
            <Section5 />
        </div>
    )
}

export default Home