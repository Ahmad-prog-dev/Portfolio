import { RiCloseLine, RiMenu2Line } from '@remixicon/react'
import React, { useState } from 'react'

const Navbar = () => {
    let [menu, setMenu] = useState(false)
    let [show, setShow] = useState(true)
  return (
   <nav className='flex flex-wrap justify-between item-center md:items-center text-white px-10 pt-6 md:px-20 '>
    <span className='text-xl font-bold tracking-wide'>Protfolio</span>
        <ul className={`${menu?"block":"hidden"} mx-24 py-2 mt-4 font-semibold md:mt-5 bg-black px-2 rounded-xl bg-opacity-30 md:border-none text-center md:bg-transparent md:static md:mx-0 md:flex gap-6`}>
         <a href="#About"><li className='text-md transition-all duration-300 p-1 md:p-0'>About</li></a>  
         <a href="#Language"><li className='text-md transition-all duration-300 p-1 md:p-0'>Languages</li></a>  
         <a href="#Projects"><li className='text-md transition-all duration-300 p-1 md:p-0'>Projects</li></a>  
         <a href="#Contact"><li className='text-md transition-all duration-300 p-1 md:p-0'>Contact</li></a>  
        </ul>
    {show?
    (<RiMenu2Line size={30} className='md:hidden absolute right-10 top-6 transition-all duration-300' onClick={()=>{setMenu(!menu); setShow(!show)} }/>):(<RiCloseLine size={30} className='md:hidden absolute right-10 top-6 transition-all duration-300'/>)}
   </nav>
  )
}

export default Navbar