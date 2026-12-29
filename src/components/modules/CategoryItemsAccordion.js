"use client"

import React, { useState } from 'react'
import { IoIosArrowDown } from "react-icons/io";

import Category from '@/components/modules/Category';


function CategoryItemsAccordion({ title }) {

    const [isOpen, setIsOpen] = useState(false)

    const showAccordion = () => {
        setIsOpen(!isOpen)
    }
    return (
        <div onClick={showAccordion} className='flex flex-col gap-y-2 cursor-pointer'>
            <div className='flex justify-between items-center *:transition-all'>
                <span className='text-[13px]'>{title}</span>

                {
                    isOpen ? (
                        <IoIosArrowDown className='text-[15px] rotate-180' />
                    ) : (
                        <IoIosArrowDown className='text-[15px]' />
                    )
                }
            </div>

            <div className={`${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 h-0"} overflow-hidden`}>
                <div className='grid grid-cols-3'>
                    <Category image="category-1.webp" alt="category-1" sectiontitle="موبایل" />
                    <Category image="category-2.webp" alt="category-1" sectiontitle="لپ تاپ" />
                    <Category image="category-3.webp" alt="category-1" sectiontitle="کالا دیجیتال" />
                    <Category image="category-4.webp" alt="category-1" sectiontitle="آشپذخانه" />
                    <Category image="category-5.webp" alt="category-1" sectiontitle="لوتزم خانگی برقی" />
                    <Category image="category-6.webp" alt="category-1" sectiontitle="آرایشی بهداشتی" />
                </div>
            </div>
        </div>
    )
}

export default CategoryItemsAccordion
