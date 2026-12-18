import Link from 'next/link'
import React from 'react'

import { IoIosArrowBack } from "react-icons/io"


function MobileHeadersBasket() {
    return (
        < div className='md:hidden sticky top-0 self-start flex justify-between items-center w-full px-5 py-4 bg-white shadow-black/20 shadow-sm z-100 ' >
            <div>
                <span className="text-[20px] text-gray-800 font-bold">سبد خرید</span>
            </div>

            <button className='flex gap-x-1 *:text-blue-600'>
                <Link href="/register" className="text-[15px] text-gray-800 cursor-pointer">ورود به حساب کاربری</Link>

                <IoIosArrowBack className="text-[15px] text-gray-800" />
            </button>
        </div >
    )
}

export default MobileHeadersBasket
