"use client"

import React from 'react'
import Link from 'next/link';
import { usePathname } from 'next/navigation';

function CategoryMobile({ href, children }) {

    const pathname = usePathname()
    const isActive = pathname === href

    return (
        <Link href={href} className={`${isActive ? "text-black bg-gray-300 rounded-full " : "text-black/60"} hover:text-gray-800 transition-all py-2.5 px-4`}>
            {children}
        </Link >
    )
}

export default CategoryMobile
