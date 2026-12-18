import Link from 'next/link'
import React from 'react'

function SingleProductsContarct({ image, sectiontitle }) {
    return (
        <Link href="/" className=''>
            <img src={`/Images/Contract/${image}`} className=' w-[50px] h-[50px] ' />
            <span className='text-[12px] text-gray-600'>{sectiontitle}</span>
        </Link>
    )
}

export default SingleProductsContarct
