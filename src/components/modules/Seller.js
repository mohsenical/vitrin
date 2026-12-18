import React from 'react'

import { AiFillProduct } from "react-icons/ai";
import { FaStar } from "react-icons/fa6";
import { BsTruckFront } from "react-icons/bs";
import { GoShieldCheck } from "react-icons/go";


function Seller() {
    return (
        <div className=" justify-center  items-start sm:items-center *:py-2 text-center border border-gray-300 rounded-md sm:border-none">
            <div className='sm:hidden px-3 flex justify-start items-center w-full'>
                <span className='text-[15px] font-bold'>فروشنده</span>
            </div>


            {/* Seller */}
            <div className="px-4">
                <div className="flex justify-start md:justify-center items-center ">
                    <AiFillProduct className="text-xl p-[3px] rounded-full bg-red-500 text-white " />

                    <div className="flex flex-col items-start justify-center gap-y-2 px-1">
                        <div className="px-1">
                            <p className="text-gray-800 text-[15px] font-bold">ویترین</p>
                        </div>

                        <div className='flex justify-center items-center w-full *:px-1 divide-x divide-gray-400'>
                            <div className='flex justify-center items-center gap-x-0.5'>
                                <div className='flex justify-center items-center *: *:'>
                                    <FaStar className='text-gray-400 text-[12px]' />
                                    <FaStar className='text-gray-400 text-[12px]' />
                                    <FaStar className='text-yellow-600 text-[12px]' />
                                    <FaStar className='text-yellow-600 text-[12px]' />
                                    <FaStar className='text-yellow-600 text-[12px]' />

                                </div>
                                <span className='flex justify-center items-center text-[12px] text-gray-700'>رضایت از کالا</span>
                            </div>

                            <div className='flex justify-center items-center'>
                                <span className='text-[12px] text-gray-700'>عملکرد <span className='text-green-700'> عالی </span></span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Delivery */}
            <div className="px-4 flex justify-start sm:justify-center items-center">
                <div className="flex justify-center items-center gap-x-2">
                    <div className="flex justify-center items-center gap-x-1">
                        <BsTruckFront className="text-[20px] text-black" />
                    </div>

                    <div className='flex items-start flex-col gap-y-2 '>
                        <span className="text-[12px] text-gray-800">تحویل عادی دیجی‌کالا</span>
                        <span className="text-[12px] text-gray-700">تحویل سریع دیجی‌کالا (تهران و کرج)</span>
                    </div>
                </div>
            </div>

            {/* Warranty */}
            <div className="px-4 sm:px-0 flex justify-start sm:justify-center items-center">
                <div className="flex justify-center items-center gap-x-1">
                    <GoShieldCheck className="text-[20px] text-black mb-0.5 font-bold" />
                    <span className="text-[12px] font-bold text-gray-600">گارانتی ۱۸ ماهه شرکتی</span>
                </div>
            </div>

            {/* Add to basket & Price */}
            <div className='px-4 flex sm:justify-end justify-between items-center gap-x-1.5  w-full'>
                <div className='flex items-center justify-center gap-x-1 py-0.5'>
                    <div className='flex flex-row sm:flex-col gap-y-1 gap-x-1 sm:gap-x-0'>
                        <span className='text-gray-500 text-[12px] line-through'>12,500,000</span>

                        <div className='flex justify-center items-center gap-x-1'>
                            <span className='text-[12px] text-gray-800'>62,500,000</span>
                            <span className='text-[10px] text-red-600'>تومان</span>
                        </div>
                    </div>

                    <div className='flex justify-center items-center bg-red-500 rounded-full p-1 gap-x-0.5'>
                        <span className='text-[10px] text-white'>4%</span>
                    </div>
                </div>

                <button className='p-2.5 text-[15px] min-w-[7rem] rounded-sm text-white bg-gradient-to-t from-red-600 to-red-500 cursor-pointer'>افزودن به سبد خرید</button>

            </div>
        </div>
    )
}

export default Seller
