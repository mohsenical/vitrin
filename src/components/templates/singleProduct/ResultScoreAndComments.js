import React from 'react'

import { FaStar } from "react-icons/fa6";
import { BsStars } from "react-icons/bs";
import { IoIosArrowBack } from "react-icons/io";

function ResultScoreAndComments() {
    return (
        <>
            {/* Score & Comments */}
            <div className='flex items-center justify-start gap-x-1 w-full md:mt-2 ' >

                {/* Score */}
                < div className='flex justify-center items-center gap-x-2' >
                    <FaStar className='text-[12px] sm:text-[13px] mb-0.5 text-yellow-600' />
                    <span className='text-[12px] sm:text-[13px] text-gray-700'>4.4</span>
                    <span className='text-[12px] sm:text-[13px] text-gray-400'>(امتیاز 429 خریدار)</span>
                </div >

                {/* Ai Comments & Result Comments */}
                < div className='flex justify-center items-center gap-x-2 bg-gray-200 p-2 rounded-2xl' >
                    <div className='flex justify-center items-center gap-x-0.5'>
                        <BsStars className='text-[12px] sm:text-[13px] text-blue-800' />

                        <span className='text-gray-600 text-[12px] sm:text-[13px]'>خلاصه دیدگاه ها</span>
                    </div>

                    <IoIosArrowBack className='text-[12px] sm:text-[13px] text-gray-600' />
                </div >

                <div className='flex justify-center items-center gap-x-1 bg-gray-200 p-2 rounded-2xl'>
                    <span className='text-gray-600 text-[12px] sm:text-[13px]'>257 دیدگاه</span>

                    <IoIosArrowBack className='text-[12px] sm:text-[13px] text-gray-600' />

                </div>
            </div >
        </>
    )
}

export default ResultScoreAndComments
