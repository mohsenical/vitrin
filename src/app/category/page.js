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

export const metadata = {
    title: "دسته بندی",
}

function page() {
    return (
        <>
            <TopBar />
            <TopbarMobile />

            <div className='flex justify-between h-screen'>
                <div className='overflow-y-auto hide-scrollbar items-center  w-[24%] *:flex *:flex-col *:items-center *:justify-center *:gap-y-2 *:py-4 *:px-0.5 *:text-center *:w-full *:cursor-pointer'>
                    <div className=''>
                        <CiMobile3 className='text-gray-500 text-[30px]' />
                        <span className='leading-5 w-full text-[12px] text-gray-500 leading-3'>موبایل</span>
                    </div>

                    <div className='border-l border-gray-300 bg-gray-100'>
                        <LiaLaptopCodeSolid className='text-gray-500 text-[30px]' />
                        <span className='leading-5 w-full text-[12px] text-gray-500 leading-3'>لپتاپ ها</span>
                    </div>

                    <div className='border-l border-gray-300 bg-gray-100'>
                        <AiOutlineProduct className='text-gray-500 text-[30px]' />
                        <span className='leading-5 w-full text-[12px] text-gray-500 leading-3'>کالاهای دیجیتال</span>
                    </div>

                    <div className='border-l border-gray-300 bg-gray-100'>
                        <CgSmartHomeRefrigerator className='text-gray-500 text-[30px]' />
                        <span className='leading-5 w-full text-[12px] text-gray-500 leading-3'>لواظم خانگی و برقی</span>
                    </div>

                    <div className='border-l border-gray-300 bg-gray-100'>
                        <IoColorPaletteSharp className='text-gray-500 text-[30px]' />
                        <span className='leading-5 w-full text-[12px] text-gray-500 leading-3'>لواظم تحریر</span>
                    </div>

                    <div className='border-l border-gray-300 bg-gray-100'>
                        <GiPirateCoat className='text-gray-500 text-[30px]' />
                        <span className='leading-5 w-full text-[12px] text-gray-500 leading-3'>لباس</span>
                    </div>

                    <div className='border-l border-gray-300 bg-gray-100'>
                        <GiPirateCoat className='text-gray-500 text-[30px]' />
                        <span className='leading-5 w-full text-[12px] text-gray-500 leading-3'>لباس</span>
                    </div>

                    <div className='border-l border-gray-300 bg-gray-100'>
                        <GiPirateCoat className='text-gray-500 text-[30px]' />
                        <span className='leading-5 w-full text-[12px] text-gray-500 leading-3'>لباس</span>
                    </div>

                    <div className='border-l border-gray-300 bg-gray-100 h-[5rem]'>
                    </div>
                </div>

                <div>hi</div>
            </div>
            <FooterMobile />
        </>
    )
}

export default page
