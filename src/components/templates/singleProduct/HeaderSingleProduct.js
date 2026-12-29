import BreadCrump from '@/components/modules/BreadCrump';
import React from 'react'

import { AiOutlineShop } from "react-icons/ai";

function HeaderSingleProduct() {
    return (
        <div className='fixed top-0 z-10 rounded-md shadow-md shadow-black/10 md:shadow-none md:bg-none flex justify-between items-center w-full p-1 backdrop-blur-md bg-white/10'>
            <BreadCrump />

            {/* Sellers Button */}
            <button className='hidden sm:flex justify-end items-center gap-x-1 w-[20%] cursor-pointer *:text-gray-400 hover:*:text-gray-600 *:transition-all'>
                <span className='text-[14px]'>فروش در ویترین</span>

                <AiOutlineShop className='text-[25px]' />
            </button>
        </div>
    )
}

export default HeaderSingleProduct
