import Link from 'next/link'
import React from 'react'

function FotterLink({ title }) {
    return (
        <div className='p-2'>
            <ul className='flex flex-col *:w-full'>
                <li className='mb-2 w-full'>
                    <span className="sm:text-[9px] md:text-[12px] lg:text-[18px] text-gray-800 font-bold"> {title} </span>
                </li>
                <li className='flex justify-start items-center gap-x-1 px-1 lg:my-0.5 *:text-gray-500 *:hover:text-gray-800 *:transition-all '>
                    <span>-</span>
                    <Link href="/" className='sm:text-[10px] lg:text-[12px]' href="/">فروش در ویترین</Link>
                </li>
                <li className='flex justify-start items-center gap-x-1 px-1 lg:my-0.5 *:text-gray-500 *:hover:text-gray-800 *:transition-all '>
                    <span>-</span>
                    <Link className='sm:text-[10px] lg:text-[12px]' href="/">فرصت های شغلی</Link>
                </li>
                <li className='flex justify-start items-center gap-x-1 px-1 lg:my-0.5 *:text-gray-500 *:hover:text-gray-800 *:transition-all '>
                    <span>-</span>
                    <Link className='sm:text-[10px] lg:text-[12px]' href="/">گذارش تخلف در ویترین</Link>
                </li>
                <li className='flex justify-start items-center gap-x-1 px-1 lg:my-0.5 *:text-gray-500 *:hover:text-gray-800 *:transition-all '>
                    <span>-</span>
                    <Link className='sm:text-[10px] lg:text-[12px]' href="/">تماس با ویترین</Link>
                </li>
                <li className='flex justify-start items-center gap-x-1 px-1 lg:my-0.5 *:text-gray-500 *:hover:text-gray-800 *:transition-all '>
                    <span>-</span>
                    <Link className='sm:text-[10px] lg:text-[12px]' href="/">درباره ویترین</Link>
                </li>
            </ul>
        </div>
    )
}

export default FotterLink
