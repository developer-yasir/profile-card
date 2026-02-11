import React from 'react'
import ProfilePic from "../assets/profile.png"
import { Github, Linkedin, Instagram, Twitter } from "lucide-react";

const ProfileCard = () => {
  return (
    <div className='flex justify-center items-center h-screen '>
      <div className='border h-[400px] w-80 p-4 flex flex-col justify-center rounded-lg shadow-md'>
        <div className='flex flex-col justify-center text-center mb-5 items-center'>
          <img className='h-20 w-20 rounded-full' src={ProfilePic} alt="Sarah Dole Profile" />
          <h2 className='font-bold mt-2'>Sarah Dole</h2>
          <p className='text-gray-600 text-sm'>Front End Engineer @ Microsoft</p>
        </div>
        <p className='text-sm text-gray-700 mb-4'>
          I turn coffee into bugs which are fixed by someone else. Certified Stack Overflow and ChatGPT developer.
        </p>
        <button className='border p-2 mt-2 rounded-md w-full bg-[#4338CA] text-white hover:bg-[#3730A3]'>
          Contact me
        </button>
        <div className="flex gap-4 justify-around items-center mt-5">
          <Github className="w-6 h-6 text-gray-700 hover:text-black cursor-pointer" />
          <Linkedin className="w-6 h-6 text-blue-600 hover:text-blue-800 cursor-pointer" />
          <Instagram className="w-6 h-6 text-pink-600 hover:text-pink-800 cursor-pointer" />
          <Twitter className="w-6 h-6 text-sky-500 hover:text-sky-700 cursor-pointer" />
        </div>
      </div>
    </div>
  )
}

export default ProfileCard
