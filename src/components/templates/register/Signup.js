import React from 'react'
import Link from 'next/link'

import { IoArrowBackOutline } from "react-icons/io5";



function Signup({ registerHandeler }) {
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
                    <span className='text-gray-800 font-bold text-[15px]'>ورود یا ثبت‌نام در ویترین </span>
                    <span className='text-gray-500 text-[12px]'> لطفا شماره موبایل یا ایمیل خود را وارد کنید</span>
                </div>

                <div className='flex w-full sm:justify-center'>
                    <div className='flex flex-col items-start gap-y-2 w-full'>
                        <div className='flex justify-center items-center p-3 border border-gray-300 w-full rounded-md '>
                            <input placeholder='شماره موبایل' className='w-full h-full text-[12px] text-gray-800 border-none focus:border-none outline-none focus:outline-none' />
                        </div>
                        <span className='text-[12px] px-1 text-red-500'>لطفا این قسمت را خالی نگذارید</span>
                    </div>
                </div >

                <div className='w-full flex justify-center items-center w-full'>
                    <button onClick={registerHandeler} className='w-full p-3.5 text-[14px] rounded-md text-white bg-gradient-to-t from-red-600 to-red-500 cursor-pointer'>
                        ورود به ویترین
                    </button>
                </div>

                <div className='flex justify-start sm:justify-around text-[20px] text-gray-600'>
                    <span className='text-[12px]'> ورود شما به معنای پذیرش  <Link href="/" className='text-red-500'>شرایط ویترین</Link> و  <Link href="/" className='text-red-500'>قوانین حریم ‌خصوصی</Link> است</span>
                </div>

            </div >
        </>

    )
}

export default Signup
