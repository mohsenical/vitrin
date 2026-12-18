import React from 'react'
import Link from 'next/link';

function HeaderProductDetail() {
    return (
        <div className='flex flex-col justify-center items-start gap-y-2 w-full pb-4 bg-white rounded-t-xl sm:rounded-none pt-2 sm:pt-0'>
            {/* BreadCrump */}
            <div className='flex justify-start items-center w-[80%]'>
                <div className='flex justify-center items-center divide-x divide-gray-300 *:px-3 py-3'>

                    <Link href="/" className='text-[15px] sm:text-blue-600 text-gray-600 sm:hover:text-blue-600 hover:text-gray-800 transition-all'>
                        خانه
                    </Link>



                    <Link href="/" className='text-[15px] sm:text-blue-600 text-gray-600 sm:hover:text-blue-600 hover:text-gray-800 transition-all'>
                        محصولات
                    </Link>



                    <Link href="/" className='text-[15px] sm:text-blue-600 text-gray-600 sm:hover:text-blue-600 hover:text-gray-800 transition-all'>
                        صندلی بچه ها
                    </Link>

                </div>
            </div>

            <div className='flex flex-col gap-y-4 px-2'>
                <div className='flex justify-center items-center w-[30%]  p-2 rounded-md bg-gradient-to-t from-red-600 to-red-500'>
                    <span className='text-white sm:text-[18px] text-[15px]'>کالا اصل نیست</span>
                </div>


                <span className='text-gray-800 text-[18px] leading-7 md:leading-none font-bold'>کاور مدل سیلیکونی مناسب برای گوشی موبایل اپل iPhone 13/iPhone 14</span>
            </div>
        </div>
    )
}

export default HeaderProductDetail
