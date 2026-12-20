import Link from 'next/link'
import React from 'react'

import { IoMdStar } from "react-icons/io";


function Card({ image, alt }) {
    return (
        <Link href="/products/react">
            <div className="flex flex-col min-h-50 justify-center gap-y-0 p-2 shadow-sm shadow-black/30 hover:shadow-md hover:shadow-black/50 transition-all">
                {/* <span className="text-[12px] text-red-600">فروش ویژه</span> */}

                <div className='flex justify-center items-center m-auto w-[180px] h-[220px] sm:h-[200px] md:h-[250px]'>
                    <img src={`/Images/Products/${image}`} alt={alt} className="w-full h-full object-contain object-center" />
                </div>

                <div className="flex flex-col gap-y-2 justify-center items-center px-1">
                    <span className="text-[14px] text-gray-700 leading-5 ">کیت پنچرگیری لاستیک خودرو سیموند مدل YP-015 مجموعه 15 عددی</span>

                    <div className="flex justify-between items-center w-full">
                        <div>
                            <span className="w-[80%] text-[10px] text-red-600">تنها 2 عدد در انبار باقی مانده است</span>
                        </div>

                        <div className="flex justify-center items-center">
                            <span className="text-[15px] text-gray-700">4.5</span>
                            <IoMdStar className="text-yellow-600 text-[17px] mb-1" />
                        </div>
                    </div>


                    <div className="flex justify-between items-center w-full px-1 pb-1">
                        <div>
                            <div className="bg-red-600 px-2 py-1 rounded-full ">
                                <span className="text-white text-[12px]">35%</span>
                            </div>
                        </div>

                        <div className="flex justify-center items-center gap-x-1">
                            <span className="text-[15px] text-gray-600">1,200,000</span>
                            <span className="text-[12px] text-rose-500">تومان</span>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    )
}

export default Card
