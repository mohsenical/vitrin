import React from 'react'
import Link from 'next/link';


function MenuProductDetails() {
    return (
        <div className='flex justify-start items-center w-full border-b border-gray-300 px-2 *:py-1 *:px-4 mt-1 transition-all *:transition-all *:cursor-pointer'>
            <Link href="/products/react/" className='border-b-4 border-red-500 *:text-red-500 rounded-sm  *:transition-all'>
                <span className='text-[14px] font-bold text-gray-600'>بررسی تخصصی</span>
            </Link>

            <Link href="/products/react/specifications" className='hover:border-b-4 hover:border-red-500 hover:*:text-red-500 hover:rounded-sm *:transition-all'>
                <span className='text-[14px] font-bold text-gray-600'>مشخصات</span>
            </Link>

            <Link href="/products/react/comments" className='hover:border-b-4 hover:border-red-500 hover:*:text-red-500 hover:rounded-sm *:transition-all'>
                <span className='text-[14px] font-bold text-gray-600'>دیدگاه ها</span>
            </Link>
        </div>
    )
}

export default MenuProductDetails
