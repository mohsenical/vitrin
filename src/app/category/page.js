import React from 'react'

import FooterMobile from '@/components/modules/FooterMobile'
import TopBar from '@/components/modules/TopBar'
import TopbarMobile from '@/components/templates/index/TopbarMobile'

import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowDown } from "react-icons/io";
import SideBarCategory from '@/components/templates/Categories/SideBarCategory';

export const metadata = {
    title: "دسته بندی",
}

function page() {
    return (
        <>
            <TopBar />
            <TopbarMobile />

            <div className='flex justify-between h-screen'>
                <SideBarCategory />

                <div className='px-3 py-4 w-full'>
                    <div className='flex justify-start items-center gap-x-2 w-full p-2 mb-5 *:text-blue-950 *:text-[13px]'>
                        <span>همه محصولات موبایل</span>

                        <IoIosArrowBack />
                    </div>


                    <div className='divide-y divide-gray-300 w-full *:px-3 *:py-5'>
                        <div className='cursor-pointer'>
                            <div className='flex justify-between items-center'>
                                <span className='text-[13px]'>گوشی های اپل</span>
                                <IoIosArrowDown className='text-[15px]' />
                            </div>
                            <div></div>
                        </div>

                        <div className='cursor-pointer'>
                            <div className='flex justify-between items-center'>
                                <span className='text-[13px]'>گوشی های اپل</span>
                                <IoIosArrowDown className='text-[15px]' />
                            </div>
                            <div></div>
                        </div>

                        <div className='cursor-pointer'>
                            <div className='flex justify-between items-center'>
                                <span className='text-[13px]'>گوشی های اپل</span>
                                <IoIosArrowDown className='text-[15px]' />
                            </div>
                            <div></div>
                        </div>

                        <div className='cursor-pointer'>
                            <div className='flex justify-between items-center'>
                                <span className='text-[13px]'>گوشی های اپل</span>
                                <IoIosArrowDown className='text-[15px]' />
                            </div>
                            <div></div>
                        </div>

                        <div className='cursor-pointer'>
                            <div className='flex justify-between items-center'>
                                <span className='text-[13px]'>گوشی های اپل</span>
                                <IoIosArrowDown className='text-[15px]' />
                            </div>
                            <div></div>
                        </div>
                    </div>
                </div>
            </div>
            <FooterMobile />
        </>
    )
}

export default page
