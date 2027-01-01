"use client"
import React, { useState } from 'react'
import { FiMenu, FiBell, FiSearch } from "react-icons/fi";


function DashboardHeader() {

    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="flex sticky top-0 z-30 w-full p-3 border-b border-gray-100 bg-white/10 backdrop-blur-sm sm:px-8">
            <div className="flex justify-between items-center gap-3 w-full">
                <button onClick={() => setSidebarOpen(true)} className="sm:hidden rounded-xl border border-gray-200 p-2 text-gray-600 lg:hidden" aria-label="باز کردن منو">
                    <FiMenu size={21} />
                </button>
                <div className='flex flex-col justify-center items-start gap-y-2 w-full'>
                    <h2 className="text-sm font-bold text-gray-900 sm:text-[18px]">پنل مدیریت ویترین</h2>
                    <p className="mt-1 hidden text-[13px] text-gray-400 sm:block">مدیریت هوشمند فروشگاه شما</p>
                </div>
            </div>

            <div className="flex items-center gap-3 sm:gap-5">
                <div className="hidden items-center gap-2 rounded-xl bg-gray-50 px-4 py-2.5 md:flex">
                    <FiSearch className="text-gray-400" size={17} />
                    <input placeholder="جستجو در داشبورد..." className="w-44 bg-transparent text-[12px] outline-none placeholder:text-gray-400" />
                </div>

                <button aria-label="اعلان‌ها" className="cursor-pointer relative rounded-xl border border-gray-100 p-2.5 text-gray-500 transition hover:bg-red-50 hover:text-red-600">
                    <FiBell size={19} /><span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-red-600" />
                </button>

                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-50 font-bold text-red-600">
                    A
                </div>
            </div>
        </div>
    )
}

export default DashboardHeader
