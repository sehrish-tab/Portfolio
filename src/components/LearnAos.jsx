import Aos from 'aos'
import React, { useEffect } from 'react'

const LearnAos = () => {
useEffect(()=>{
     Aos.init();
        }, [])
  return (
    <div>
        <div
        data-aos="fade-down"
        data-aos-duration="2000"
       className='animation'>FADE</div>
       <div
       data-aos="fade-right"
       data-aos-duration="2000"
       className='animation'>FADE</div>
       <div
       data-aos="fade-left"
       data-aos-duration="2000"
       className='animation'>FADE</div>
       <hr></hr>
       <div
       data-aos="flip-left"
        data-aos-duration="2000"
       className='animation'>FLIP</div>
       <div
       data-aos="flip-right"
       data-aos-duration="2000"
       className='animation'>FLIP</div>
       <div
       data-aos="flip-down"
       data-aos-duration="2000"
       className='animation'>FLIP</div>
       <hr></hr>
       <div
       data-aos="zoom-in"
        data-aos-duration="2000"
       className='animation'>ZOOM</div>
       <div
       data-aos="zoom-in-up"
       data-aos-duration="2000"
       className='animation'>ZOOM</div>
       <div
       data-aos="zoom-in-down"
       data-aos-duration="2000"
       className='animation'>ZOOM</div>
       <hr></hr>
       <div
       data-aos="fade-down"
     data-aos-easing="linear"
     data-aos-duration="1500"
       className='animation'>EXAMPLE</div>
       <div
       data-aos="fade-zoom-in"
     data-aos-easing="ease-in-back"
     data-aos-delay="300"
     data-aos-offset="0"
       className='animation'>EXAMPLE</div>
       <div
       data-aos="flip-left"
     data-aos-easing="ease-out-cubic"
     data-aos-duration="2000"
       className='animation'>EXAMPLE</div>
       <hr></hr>
       <div
       data-aos="fade-up"
     data-aos-anchor-placement="bottom-center"
        data-aos-duration="2000"
       className='animation'>ANCHOR</div>
       <div
       data-aos="fade-up"
     data-aos-anchor-placement="top-bottom"
       className='animation'>ANCHOR</div>
       <div
       data-aos="fade-up"
     data-aos-anchor-placement="center-center"
       className='animation'>ANCHOR</div>
       
       
    </div>
  )
}

export default LearnAos
