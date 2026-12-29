import React from 'react'

import CategoryProductDetails from '@/components/modules/MenuProductDetails';


function MenuProductDetails() {
    return (
        <div className='flex justify-center sm:justify-start xl:justify-center items-center w-fullsm:py-2 py-1 sm:px-3 px-2 mt-1 transition-all *:transition-all *:cursor-pointer'>
            <CategoryProductDetails href="/products/react">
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
