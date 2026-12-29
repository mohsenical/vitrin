import CategoryItemsAccordion from '@/components/modules/CategoryItemsAccordion';
import React from 'react'
import { IoIosArrowBack } from "react-icons/io";

function CategoriesItems() {
    return (
        <div className='px-3 py-4 w-full'>
            <div className='flex justify-start items-center gap-x-2 w-full p-2 mb-5 *:text-blue-950 *:text-[13px]'>
                <span>همه محصولات موبایل</span>

                <IoIosArrowBack />
            </div>


            <div className='divide-y divide-gray-300 w-full *:px-3 *:py-5'>
                <CategoryItemsAccordion />
                <CategoryItemsAccordion />
                <CategoryItemsAccordion />
                <CategoryItemsAccordion />
                <CategoryItemsAccordion />
                <CategoryItemsAccordion />
                <CategoryItemsAccordion />
                <CategoryItemsAccordion />
                <CategoryItemsAccordion />
                <CategoryItemsAccordion />
                <CategoryItemsAccordion />
                <CategoryItemsAccordion />
                <CategoryItemsAccordion />
            </div>
        </div>
    )
}

export default CategoriesItems
