import React from 'react'
import { FaHome, FaFolderOpen, FaUserAlt, FaEnvelope } from 'react-icons/fa'

const Bottombar = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-[#241F21] shadow-md flex justify-around items-center h-16 z-50">
      <a 
        href="#home" 
        className="flex flex-col items-center text-sm text-white hover:text-orange-500 transition-colors"
      >
        <FaHome size={20} />
        <span>Home</span>
      </a>
      <a 
        href="#projects" 
        className="flex flex-col items-center text-sm text-white hover:text-orange-500 transition-colors"
      >
        <FaFolderOpen size={20} />
        <span>Projects</span>
      </a>
      <a 
        href="#about" 
        className="flex flex-col items-center text-sm text-white hover:text-orange-500 transition-colors"
      >
        <FaUserAlt size={20} />
        <span>About</span>
      </a>
      <a 
        href="#contact" 
        className="flex flex-col items-center text-sm text-white hover:text-orange-500 transition-colors"
      >
        <FaEnvelope size={20} />
        <span>Contact</span>
      </a>
    </div>
  )
}

export default Bottombar