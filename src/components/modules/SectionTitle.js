import React from 'react'
import { BiCategoryAlt } from "react-icons/bi";


function SectionTitle({ sectiontitle }) {
    return (
        <div className=' w-full h-[20%] py-1 sm:py-3 sm:px-2 mb-3 sm:mb-0'>
            <div className='flex justify-start items-center gap-x-1 h-full p-1 border-s-2 border-orange-400'>
                <BiCategoryAlt className='text-[17px] sm:text-[20px] text-gray-800' />
                <span className='text-[15px] sm:text-[20px] text-gray-800'>{sectiontitle}</span>
            </div>
        </div>
    )
}

export default SectionTitle
