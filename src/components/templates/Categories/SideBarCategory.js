import React from 'react'
import { CiMobile3 } from "react-icons/ci";
import { LiaLaptopCodeSolid } from "react-icons/lia";
import { AiOutlineProduct } from "react-icons/ai";
import { CgSmartHomeRefrigerator } from "react-icons/cg";
import { IoColorPaletteSharp } from "react-icons/io5";
import { GiPirateCoat } from "react-icons/gi";

function SideBarCategory() {
    return (
        <div className='bg-gray-100 h-screen w-[35%]'>
            <div className='overflow-y-auto hide-scrollbar h-145 items-center w-full divide-y divide-gray-300 *:flex *:flex-col *:items-center *:justify-center *:gap-y-2 *:py-3 *:px-0.5 *:text-center *:w-full *:cursor-pointer'>
                <div className='*:text-red-500 bg-white'>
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

                <div className='*:text-gray-500 border-l border-gray-300 bg-gray-100 h-[5rem]'></div>
            </div>
        </div>
    )
}

export default SideBarCategory
