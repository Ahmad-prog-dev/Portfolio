import React from 'react'
import AboutImg from '../assets/avatar2.png'
import {IoArrowForward} from 'react-icons/io5'
const About = () => {
  return (
    <div id='About' className='text-white md:flex overflow-hidden items-center md:flex-wrap md:justify-center bg-black shadow-xl mx-0 md:mx-20 bg-opacity-30 rounded-lg p-12'>
        <div>
            <h2 className='text-2xl md:text-4xl font-bold'>About</h2>
            <div className="md:flex flex-wrap flex-col md:flex-row items-center">
                <img className='md:h-80' src={AboutImg} alt="About img" />
                <ul>
                    <div className='flex gap-3 py-4'>
                        <IoArrowForward size={30} className='mt-1'/>
                      
                        <span className='w-96'>
                            <h1 className='text-xl md:text-2xl font-semibold leading-normal'>Frontend Developer</h1>
                            <p className='text-sm md:text-md leading-tight'>I am a passionate frontend developer skilled in HTML, CSS, JavaScript, React, Tailwind, GSAP, and ScrollTrigger, currently studying Software Engineering, eager to create modern, responsive, and interactive web experiences.</p>
                        </span>
                    </div>
                    <div className='flex gap-3 py-4'>
                        <IoArrowForward size={30} className='mt-1'/>
                        <span className='w-96'>
                            <h1 className='text-xl md:text-2xl font-semibold leading-normal'>Responsive Design</h1>
                            <p className='text-sm md:text-md leading-tight'>I specialize in responsive design, ensuring websites adapt seamlessly to all devices. With expertise in HTML, CSS, React, and Tailwind, I create user-friendly, accessible, and visually appealing interfaces for smooth user experiences.</p>
                        </span>
                    </div>
                    <div className='flex gap-3 py-4'>
                        <IoArrowForward size={30} className='mt-1'/>
                        <span className='w-96'>
                            <h1 className='text-xl md:text-2xl font-semibold leading-normal'>Animating Website Developer</h1>
                            <p className='text-sm md:text-md leading-tight'>I am an animating website developer skilled in GSAP, ScrollTrigger, and React, creating smooth, engaging, and interactive animations that bring websites to life while ensuring responsiveness and modern user experiences.</p>
                        </span>
                    </div>
                </ul>
            </div>
        </div>
    </div>
  )
}

export default About