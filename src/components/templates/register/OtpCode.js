import React from 'react'
import Link from 'next/link'

import { IoArrowBackOutline } from "react-icons/io5";
import { IoIosArrowBack } from "react-icons/io";



function OtpCode({ phone }) {
    return (
        <>
            <div className='fixed right-5 top-5 sm:hidden'>
                <Link href='/' className=''>
                    <IoArrowBackOutline className='text-[20px] rotate-180 cursor-pointer text-gray-800' />
                </Link>
            </div>

            <div className='flex flex-col gap-y-5 px-5 py-8 w-full sm:min-w-[27rem] sm:max-w-[27rem] sm:border sm:border-gray-300 sm:rounded-md'>
                <div className='flex w-full mb-7'>
                    <Link href='/' className='hidden sm:inline-block'>
                        <IoArrowBackOutline className='text-[20px] rotate-180 cursor-pointer text-gray-800' />
                    </Link>

                    <div className='flex justify-center items-center w-[90%]'>
                        <span className='text-[25px] font-bold text-red-600'>ویترین</span>
                    </div>
                </div>

                <div className='w-full flex flex-col gap-y-7 sm:gap-y-3 '>
                    <span className='text-gray-800 font-bold text-[15px]'> کد تایید را وارد کنید </span>

                    <div className=''>
                        <span className='text-gray-500 text-[12px] leading-5'>حساب کاربری با شماره مبایل {phone} وجود ندارد برای ساخت حساب جدید , کد تایید برای این شماره ارسال گردید</span>
                    </div>
                </div>

                <div className='flex flex-col gap-y-7'>
                    <div className='flex w-full sm:justify-center'>
                        <div className='flex flex-col items-start gap-y-2 w-full'>
                            <div className='flex justify-center items-center p-3 border border-gray-300 w-full rounded-md '>
                                <input placeholder='کد را وارد کنید' className='w-full h-full text-[12px] text-gray-800 border-none focus:border-none outline-none focus:outline-none' />
                            </div>
                        </div>
                    </div >

                    <div>
                        <span className='flex justify-center items-center gap-x-2 w-full text-gray-500 text-[12px]'>
                            دریافت مجدد کد از طریق
                            <div className='flex gap-x-1 text-red-500'>
                                <span className=''>پیامک</span>
                                <IoIosArrowBack />
                            </div>
                        </span>
                    </div>

                    <Link href="/dashboard" className='w-full flex justify-center items-center w-full'>
                        <button className='w-full p-3.5 text-[14px] rounded-md text-white bg-gradient-to-t from-red-600 to-red-500 cursor-pointer'>
                            ورود به ویترین
                        </button>
                    </Link>
                </div>

            </div >
        </>

    )
}

export default OtpCode
