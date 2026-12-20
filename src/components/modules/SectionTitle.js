import Link from 'next/link';
import React from 'react'
import { BiCategoryAlt } from "react-icons/bi";


function SectionTitle({ sectiontitle, button }) {
    return (
        <div className='flex justify-between items-center w-full h-[20%] py-1 sm:py-3 sm:px-2  sm:mb-0'>
            <div className='flex justify-start items-center gap-x-1 h-full p-1 border-s-2 border-orange-400'>
                <BiCategoryAlt className='text-[17px] sm:text-[20px] text-gray-800' />
                <span className='text-[15px] sm:text-[20px] text-gray-800'>{sectiontitle}</span>
            </div>

            {
                button ? (
                    <Link href="/products" className='flex justify-center items-center bg-gradient-to-t from-red-700 to-red-400 rounded-2xl p-2'>
                        <span className='text-white text-[14px] sm:text-[15px]'>{button}</span>
                    </Link>
                ) : null

            }
        </div>
    )
}

export default SectionTitle
