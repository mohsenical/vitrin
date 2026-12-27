"use client"
import React, { useState } from 'react'
import Filter from '@/components/modules/Filter'
    ;

import { IoIosArrowDown } from "react-icons/io";


function FilteredProductsmobile() {

    const [isOpen, setIsOpen] = useState(false)

    const openFilters = () => {
        setIsOpen(!isOpen)
    }

    return (
        <div className=''>
            <div className='xl:hidden w-full border border-gray-300 rounded-md overflow-hidden shadow-md shadow-black/10'>
                <div onClick={openFilters} className='flex justify-between items-center w-full p-2 px-3 border-b border-gray-300 shadow-md shadow-black/10 cursor-pointer'>
                    <span className='text-[20px] font-bold text-gray-800'>فیلترها</span>

                    <button className='text-[15px] text-white p-1.5 rounded-xl bg-gradient-to-t from-blue-800 to-blue-400 cursor-pointer *:transition-all '>
                        {
                            isOpen ? (
                                <div className='flex justify-center items-center gap-x-2 p-0.5 *:transition-all'>
                                    {/* <span className=''>حذف فیلترها</span> */}
                                    <IoIosArrowDown className='rotate-180' />
                                </div>
                            ) : (
                                <div className='flex justify-center items-center gap-x-2 p-0.5 *:transition-all'>
                                    {/* <span>انتخواب فیلترها</span> */}
                                    <IoIosArrowDown />
                                </div>
                            )
                        }
                    </button>
                </div>


                <div className={`${isOpen ? "grid-rows-[1fr] opacity-100 h-60" : "grid-rows-[0fr] opacity-0 h-0"}  transition-all overflow-hidden transition-[grid-template-rows,opacity] duration-300 ease-in-out hide-scrollbar w-full  px-2 *:flex *:flex-1 *:justify-between *:items-center *:px-3 *:py-4 *:cursor-pointer divide-y-1 divide-gray-300 overflow-y-auto`}>
                    <Filter sectiontitle="قابلیت‌های مقاومتی" />
                    <Filter sectiontitle="نگهداری" />
                    <Filter sectiontitle="رنگ صفحه" />
                    <Filter sectiontitle="نوع تابلو" />
                    <Filter sectiontitle="زبان نوشتار" />
                    <Filter sectiontitle="فرم طراحی" />
                    <Filter sectiontitle="جنس محافظ" />
                    <Filter sectiontitle="قابلیت‌های ویژه" />
                    <Filter sectiontitle="قابلیت‌های مقاومتی" />
                    <Filter sectiontitle="نگهداری" />
                    <Filter sectiontitle="رنگ صفحه" />
                    <Filter sectiontitle="نوع تابلو" />
                    <Filter sectiontitle="زبان نوشتار" />
                    <Filter sectiontitle="فرم طراحی" />
                    <Filter sectiontitle="جنس محافظ" />
                    <Filter sectiontitle="قابلیت‌های ویژه" />
                    <Filter sectiontitle="قابلیت‌های مقاومتی" />
                    <Filter sectiontitle="نگهداری" />
                    <Filter sectiontitle="رنگ صفحه" />
                    <Filter sectiontitle="نوع تابلو" />
                    <Filter sectiontitle="زبان نوشتار" />
                    <Filter sectiontitle="فرم طراحی" />
                    <Filter sectiontitle="جنس محافظ" />
                    <Filter sectiontitle="قابلیت‌های ویژه" />
                </div>
            </div>
        </div>
    )
}

export default FilteredProductsmobile
