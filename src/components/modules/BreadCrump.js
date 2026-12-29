import Link from 'next/link'
import React from 'react'

function BreadCrump() {
    return (
        <div className='flex justify-center sm:justify-start items-center w-full sm:w-[80%]'>
            <div className='flex justify-center items-center divide-x divide-gray-300 *:px-4 py-4'>

                <Link href="/" className='text-[15px] text-gray-500 hover:text-gray-600 transition-all'>
                    خانه
                </Link>



                <Link href="/" className='text-[15px] text-gray-500 hover:text-gray-600 transition-all'>
                    محصولات
                </Link>



                <Link href="/" className='text-[15px] text-gray-500 hover:text-gray-600 transition-all'>
                    صندلی بچه ها
                </Link>

            </div>
        </div>
    )
}

export default BreadCrump
