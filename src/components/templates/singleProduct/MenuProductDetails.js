import React from 'react'

import CategoryProductDetails from '@/components/modules/MenuProductDetails';


function MenuProductDetails() {
    return (
        <div className='flex justify-start items-center w-full border-b border-gray-300 px-2 *:py-1 *:px-4 mt-1 transition-all *:transition-all *:cursor-pointer'>
            <CategoryProductDetails href="/products/react/">
                <span className='text-[14px] font-bold '>بررسی تخصصی</span>
            </CategoryProductDetails>

            <CategoryProductDetails href="/products/react/specifications">
                <span className='text-[14px] font-bold '>مشخصات</span>
            </CategoryProductDetails>

            <CategoryProductDetails href="/products/react/comments">
                <span className='text-[14px] font-bold '>دیدگاه ها</span>
            </CategoryProductDetails>
        </div>
    )
}

export default MenuProductDetails
