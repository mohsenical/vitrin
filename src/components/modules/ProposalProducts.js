import Link from 'next/link'
import React from 'react'

function ProposalProducts() {
    return (
        <div className='p-[1px] rounded-md overflow-hidde p-1'>
            <Link href="/products/next" className='flex flex-col gap-y-1 h-full w-full bg-white border-gray-300 border border-gray-300 rounded-md cursor-pointer overflow-hidden'>

                <div className='flex justify-center items-cente py-2'>
                    <img src='/Images/SingleProduct/iphone-1.webp' alt='' className='h-[150px] sm:h-[180px] object-center object-contain' />
                </div>

                <div className='flex flex-col gap-y-0.5 sm:gap-y-2'>
                    <div className='w-full flex justify-start items-center px-2'>
                        <span className='text-[12px] sm:text-[14px] font-bold leading-5 sm:leading-5 line-clamp-3 sm:line-clamp-none text-gray-700'>کاور مدل سیلیکونی مناسب برای گوشی موبایل اپل iPhone 13/iPhone 14</span>
                    </div>

                    <div className='flex flex-col justify-end items-end gap-y-1 p-1 sm:p-2 ml-1'>
                        <span className='text-gray-500 text-[12px] line-through'>12,500,000</span>

                        <div className='flex justify-center items-center gap-x-1'>
                            <span className='text-[12px] text-gray-800'>62,500,000</span>
                            <span className='text-[12px] text-red-600'>تومان</span>
                        </div>
                    </div>
                </div >
            </Link>
        </div>
    )
}

export default ProposalProducts
