import React from 'react'

import FooterMobile from '@/components/modules/FooterMobile'
import TopBar from '@/components/modules/TopBar'
import TopbarMobile from '@/components/templates/index/TopbarMobile'

import { CiMobile3 } from "react-icons/ci";
import { LiaLaptopCodeSolid } from "react-icons/lia";
import { AiOutlineProduct } from "react-icons/ai";
import { CgSmartHomeRefrigerator } from "react-icons/cg";
import { IoColorPaletteSharp } from "react-icons/io5";
import { GiPirateCoat } from "react-icons/gi";
import { IoIosArrowBack } from "react-icons/io";

export const metadata = {
    title: "دسته بندی",
}

function page() {
    return (
        <>
            <TopBar />
            <TopbarMobile />

            <div className='flex justify-between h-screen'>
                <div className='overflow-y-auto hide-scrollbar items-center w-[35%] divide-y divide-gray-300 *:flex *:flex-col *:items-center *:justify-center *:gap-y-1 *:py-3 *:px-0.5 *:text-center *:w-full *:cursor-pointer'>
                    <div className='*:text-red-500 '>
                        <CiMobile3 className='text-[25px]' />
                        <span className='leading-5 w-full text-[10px]'>موبایل</span>
                    </div>

                    <div className='*:text-gray-500 border-l border-gray-300 bg-gray-100'>
                        <LiaLaptopCodeSolid className='text-[25px]' />
                        <span className='leading-5 w-full text-[10px]'>لپتاپ ها</span>
                    </div>

                    <div className='*:text-gray-500 border-l border-gray-300 bg-gray-100'>
                        <AiOutlineProduct className='text-[25px]' />
                        <span className='leading-5 w-full text-[10px]'>کالاهای دیجیتال</span>
                    </div>

                    <div className='*:text-gray-500 border-l border-gray-300 bg-gray-100'>
                        <CgSmartHomeRefrigerator className='text-[25px]' />
                        <span className='leading-5 w-full text-[10px]'>لواظم خانگی و برقی</span>
                    </div>

                    <div className='*:text-gray-500 border-l border-gray-300 bg-gray-100'>
                        <IoColorPaletteSharp className='text-[25px]' />
                        <span className='leading-5 w-full text-[10px]'>لواظم تحریر</span>
                    </div>

                    <div className='*:text-gray-500 border-l border-gray-300 bg-gray-100'>
                        <GiPirateCoat className='text-[25px]' />
                        <span className='leading-5 w-full text-[10px]'>لباس</span>
                    </div>

                    <div className='*:text-gray-500 border-l border-gray-300 bg-gray-100'>
                        <GiPirateCoat className='text-[25px]' />
                        <span className='leading-5 w-full text-[10px]'>لباس</span>
                    </div>

                    <div className='*:text-gray-500 border-l border-gray-300 bg-gray-100'>
                        <GiPirateCoat className='text-[25px]' />
                        <span className='leading-5 w-full text-[10px]'>لباس</span>
                    </div>

                    <div className='*:text-gray-500 border-l border-gray-300 bg-gray-100 h-[5rem]'>
                    </div>
                </div>

                <div className='px-3 py-4 w-full'>
                    <div className='flex justify-start items-center gap-x-2 w-full p-2 *:text-blue-950 *:text-[14px]'>
                        <span>همه محصولات موبایل</span>

                        <IoIosArrowBack />
                    </div>

                    <div></div>
                </div>
            </div>
            <FooterMobile />
        </>
    )
}

export default page
