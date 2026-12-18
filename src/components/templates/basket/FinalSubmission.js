import React from 'react'

import { RxExclamationMark } from "react-icons/rx"
import { FaGift } from "react-icons/fa";


function BasketSidebar() {
    return (
        <>
            <div className='hidden sm:inline-block sticky self-start top-30 py-2 w-[40%] md:w-[35%] border border-gray-300 rounded-md bg-gray-50 m-0.5'>

                {/* Headers */}
                <div className='hidden sm:flex justify-start items-center w-full py-4 px-3'>
                    <span className='text-[20px] font-bold text-gray-800'>جزئیات پرداخت</span>
                </div>

                {/* Comtent */}
                <div className='flex flex-col *:py-3 *:px-4'>
                    <div className='flex justify-between items-center px-1'>
                        <div className='flex justify-center items-center gap-x-0.5 *:text-gray-700'>
                            <span className='text-[14px]'>مجموع قیمت کالاها</span>
                            <span className='text-[14px]'>(۱ کالا)</span>
                        </div>

                        <div className='flex justify-center items-center gap-x-0.5'>
                            <span className='text-[14px] text-gray-700'>۱۱,۹۰۰,۰۰۰</span>
                            <span className='text-[12px] text-red-500'>تومان</span>
                        </div>
                    </div>

                    <div className='flex justify-between items-center bg-green-100 px-1'>
                        <div className='flex justify-center items-center gap-x-1 *:text-green-600'>
                            <FaGift className='text-[14px]' />
                            <span className='text-[14px]'>سود شما از خرید</span>
                        </div>

                        <div className='flex justify-center items-center gap-x-0.5 *:text-green-600'>
                            <span className='text-[14px]'>۱۱,۹۰۰,۰۰۰</span>
                            <span className='text-[12px]'>تومان</span>
                        </div>
                    </div>

                    <div className='flex justify-between items-center px-1'>
                        <div className='flex justify-center items-center gap-x-0.5 *:text-gray-800'>
                            <span className='text-[14px]'>مجموع سبد خرید</span>
                        </div>

                        <div className='flex justify-center items-center gap-x-0.5'>
                            <span className='text-[14px] text-gray-700'>۱۱,۹۰۰,۰۰۰</span>
                            <span className='text-[12px] text-red-500'>تومان</span>
                        </div>
                    </div>
                </div>

                {/* Button  */}
                <div className='px-3 w-full my-3'>
                    <button className='flex justify-center items-center w-full bg-gradient-to-t from-red-600 to-red-500 cursor-pointer p-2.5 rounded-md'>
                        <span className='text-white text-[18px]'>ثبت سفارش</span>
                    </button>
                </div>

                {/* Warning */}
                <div className='flex justify-start items-center gap-x-2 px-3 mb-3'>
                    <div className='bg-mist-400 rounded-full mt-1 p-0.5'>
                        <RxExclamationMark className='rounded-full text-[10px] text-gray-200' />
                    </div>

                    <div className=''>
                        <span className='text-[11px] text-gray-500'>مبلغ سفارش هنوز پرداخت نشده و‌ در صورت اتمام موجودی، کالاها از سبد حذف می‌شوند.</span>
                    </div>
                </div>
            </div>
        </>
    )
}

export default BasketSidebar
