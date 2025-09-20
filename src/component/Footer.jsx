import React from 'react'
import { MdOutlineEmail } from "react-icons/md";
import { CiLinkedin } from "react-icons/ci";
import { FaGithub } from "react-icons/fa";
import { FaPhoneAlt } from "react-icons/fa";
const Footer = () => {
  return (
    <div id='Contact' className='flex justify-around bg-[#465697] text-white p-10 md:p-12 items-center'>
        <div>
            <h1 className='text-2xl md:text-6xl font-bold'>Contact</h1>
            <h3 className='text-sm md:text-2xl font-normal'>Feel Free To reach out!</h3>
        </div>
        <ul className='text-sm md:text-xl'>
            <li className='flex gap-10'><MdOutlineEmail size={30}/> alidesigner9009@gmail.com</li>
            <li className='flex gap-10 mt-4'><CiLinkedin size={30}/> www.linkedin.com/in/ahmad-ali-4a0577328/</li>
            <li className='flex gap-10 mt-4'><FaGithub /> github.com/Ahmad-prog-dev</li>
            <li className='flex gap-10 mt-4'><FaPhoneAlt /> +92 3195016149</li>
        </ul>
    </div>
  )
}

export default Footer