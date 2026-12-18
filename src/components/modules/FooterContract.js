import Link from 'next/link'
import React from 'react'

function FooterContract({ image, sectiontitle }) {
    return (
        <Link href="/">
            <img src={`/Images/Contract/${image}`} className='w-[35px] h-[35px] ' />
            <span className='sm:text-[10px] md:text-[13px] text-gray-700'>{sectiontitle}</span>
        </Link>
    )
}

export default FooterContract
