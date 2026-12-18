import React from 'react'
import { BiCategoryAlt } from "react-icons/bi";


function SectionTitle({ sectiontitle }) {
    return (
        <div className=' w-full h-[20%] py-1 sm:p-3 mb-3 sm:mb-0'>
            <div className='flex justify-start items-center gap-x-1 h-full p-1 border-s-2 border-orange-400'>
                <BiCategoryAlt className='text-[17px] sm:text-[20px] text-gray-700' />
                <span className='text-[15px] sm:text-[17px] text-gray-700'>{sectiontitle}</span>
            </div>
        </div>
    )
}

export default SectionTitle
