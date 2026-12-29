import Brand from '@/components/modules/Brand'
import React from 'react'

function Brands() {
    return (
        <div className=" flex justify-evenly items-center gap-x-1 w-full p-1 sm:h-40 md:h-50 rounded-md ">

            <Brand src="/Images/Brand/Brand-1.jpg" />
            <Brand src="/Images/Brand/Brand-2.png" />
            <Brand src="/Images/Brand/Brand-3.png" />
            <Brand src="/Images/Brand/Brand-4.png" />
        </div>
    )
}

export default Brands
