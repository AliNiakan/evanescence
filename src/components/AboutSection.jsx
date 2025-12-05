import React, { useEffect, useRef } from 'react'
import './AboutSection.css'

const AboutSection = () => {
    const sectionRef = useRef(null);
    const addImagesRef = useRef(null);

    useEffect(() => {
        const element = sectionRef.current;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    element.classList.add('show')
                }
            },
            { threshold: 0.3 }
        )

        observer.observe(element)

        return () => observer.disconnect()
    }, [])
    useEffect(() => {
        const element = addImagesRef.current;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    element.classList.add('show')
                }
            },
            { threshold: 0.3 }
        )

        observer.observe(element)

        return () => observer.disconnect()
    }, [])


    return (
        <div className='section about-section' id='about' >
            <div className='about-container' ref={sectionRef}>
                <h1>About Band</h1>
                <p>
                    Evanescence is an American rock band founded in 1994 by singer and keyboardist Amy Lee and guitarist Ben Moody in Little Rock, Arkansas. After releasing independent EPs and a demo CD as a duo in the late 1990s, Evanescence released their debut studio album, Fallen, on Wind-up Records in 2003. Propelled by the success of hit singles like "Bring Me to Life" and "My Immortal", Fallen sold more than four million copies in the US by January 2004, garnering Evanescence two Grammy Awards out of six nominations. They released their first live album and concert DVD, Anywhere but Home, in 2004, which sold over one million copies worldwide.
                </p>
            </div>

            <div className='add-img-container' ref={addImagesRef}>
                    <img src="/addImages/EV2_THEOPENDOOR_1800X1200.webp" alt="Evanescence Band" />
                    <img src="/addImages/EV4_FALLEN_1200X1200.webp" alt="Evanescence Band" />
                    <img src="/addImages/EV9_FALLEN_1800X1200.webp" alt="Evanescence Band" />
            </div>

        </div>
    )
}

export default AboutSection