import React from 'react'
import { IoIosArrowDown } from "react-icons/io";

function CategoryItemsAccordion() {
    return (
        <div className='cursor-pointer'>
            <div className='flex justify-between items-center'>
                <span className='text-[13px]'>گوشی های اپل</span>
                <IoIosArrowDown className='text-[15px]' />
            </div>
            <div></div>
        </div>
    )
}

export default CategoryItemsAccordion
