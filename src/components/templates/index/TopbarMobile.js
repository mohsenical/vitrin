import React from 'react'

import { GoBell } from "react-icons/go";
import { IoSearchSharp } from "react-icons/io5";
import { BiSupport } from "react-icons/bi";



function TopbarMobile() {
    return (
        <div className='sticky top-0 md:hidden flex items-center w-full bg-gray-100 py-1 shadow-md shadow-black/10 z-90 mb-1'>
            <div className='flex justify-between items-center w-full p-3'>
                <div className='flex justify-center items-center p-2 bg-white border border-gray-300 rounded-full *:text-gray-800 cursor-pointer hover:border-gray-500 transition-all'>
                    <BiSupport className='text-[20px]' />
                </div>

                <div className='flex justify-start items-center gap-x-2 p-2 w-[75%] rounded-full bg-white border border-gray-300'>
                    <IoSearchSharp className='text-gray-400 font-light' />

                    <div className='flex justify-center items-center gap-x-1.5'>
                        <span className='text-[14px] text-gray-400'>جستجو در</span>
                        <span className='text-[18px] font-bold text-red-600'>ویترین</span>
                    </div>
                </div>

                <div className='flex justify-center items-center p-2 bg-white border border-gray-300 rounded-full *:text-gray-800 cursor-pointer hover:border-gray-500 transition-all'>
                    <GoBell className='text-[20px]' />
                </div>
            </div>
        </div>
    )
}

export default TopbarMobile
