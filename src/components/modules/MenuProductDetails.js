"use client"

import React from 'react'
import Link from 'next/link';
import { usePathname } from 'next/navigation';

function CategoryProductDetails({ href, children }) {

    const pathname = usePathname()
    const isActive = pathname === href

    return (
        <Link href={href} className={`${isActive ? "text-gray-800 transition-all" : "text-gray-500"} hover:text-gray-800 transition-all py-2.5 px-4`}>
            {children}
        </Link >
    )
}

export default CategoryProductDetails
