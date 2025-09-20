import React from 'react'
import avatarImg from '../assets/avatar.png'
import Text from '../Text'
const Home = () => {
  return (
    <div id='Home' className='text-white flex w-full justify-between items-start p-10 md:p-20'>
        <div className='md:w-2/4 md:pt-10'>
            <h1 className='text-3xl md:text-6xl font-bold flex leading-normal tracking-tighter'><Text/></h1>
            <p className='text-[17px] md:text-2xl leading-tight'>I am a passionate frontend developer skilled in HTML, CSS, JavaScript, React, and Tailwind CSS, focused on creating responsive, user-friendly, and visually engaging websites with smooth animations and modern designs.</p>
            <button className='mt-5 md:md-10 text-white py-2 px-3 text-sm md:text-lg md:py-2 md:px-4 hover:opacity-85 duration-300 hover-scale-105 font-semibold rounded-3xl bg-[#465697]'>Contact Me</button>
        </div>
        <div><img className='w-[90%] overflow-x-hidden'  src={avatarImg} alt="" /></div>
    </div>
  )
}

export default Home