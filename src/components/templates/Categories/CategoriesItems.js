import CategoryItemsAccordion from '@/components/modules/CategoryItemsAccordion';
import Link from 'next/link';
import React from 'react'
import { IoIosArrowBack } from "react-icons/io";

function CategoriesItems() {
    return (
        <div className='px-3 py-4 w-full overflow-y-auto hide-scrollbar h-145'>
            <div className='flex justify-start items-center gap-x-2 w-full p-2 mb-5 *:text-blue-950 *:text-[13px]'>
                <Link href='/products'>
                    <span>همه محصولات موبایل</span>
                </Link>

                <IoIosArrowBack />
            </div>


            <div className='divide-y divide-gray-300 w-full *:px-3 *:py-5'>
                <CategoryItemsAccordion title="گوشی های اپل" />
                <CategoryItemsAccordion title="برند های مختلف گوشی" />
                <CategoryItemsAccordion title="برند های برتر" />
                <CategoryItemsAccordion title="گوشی بر اساس قیمت" />
                <CategoryItemsAccordion title="گوشی بر اساس عملکرد" />
                <CategoryItemsAccordion title="گوشی بر اساس حافظه داخلی" />
                <CategoryItemsAccordion title="رزولیشن عکس" />
                <CategoryItemsAccordion title="لواظم جانبی موبایل" />
                <CategoryItemsAccordion title="قاب گوشی" />
                <CategoryItemsAccordion title="داغ ترین ها" />
                <CategoryItemsAccordion title="گوشی بر اساس حافظه داخلی" />
                <CategoryItemsAccordion title="رزولیشن عکس" />
                <CategoryItemsAccordion title="لواظم جانبی موبایل" />
                <CategoryItemsAccordion title="قاب گوشی" />
                <CategoryItemsAccordion title="داغ ترین ها" />
            </div>
        </div>
    )
}

export default CategoriesItems
