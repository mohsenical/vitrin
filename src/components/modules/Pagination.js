import React from 'react'

function Pagination() {
    return (
        <div className='flex justify-center items-center w-full mt-2 gap-x-2'>
            {/* <div className='p-2 sm:p-3 text-white bg-gradient-to-t from-red-700 to-red-400 rounded-full cursor-pointer'>
                            <span className='text-[13px] sm:text-[15px]'>صفحه قبلی</span>
                        </div> */}

            <div className='flex justify-center items-center p-2 rounded-full min-w-[30px] bg-gradient-to-t from-red-700 to-red-400 text-white'>
                <span className='text-[13px] sm:text-[15px] mt-1'>1</span>
            </div>
            <div className='flex justify-center items-center p-2 rounded-full min-w-[30px] bg-gradient-to-t from-red-700 to-red-400 text-white'>
                <span className='text-[13px] sm:text-[15px] mt-1'>2</span>
            </div>
            <div className='flex justify-center items-center p-2 rounded-full min-w-[30px] bg-gradient-to-t from-red-700 to-red-400 text-white'>
                <span className='text-[13px] sm:text-[15px] mt-1'>3</span>
            </div>

            <div className='p-2 sm:p-3 text-white bg-gradient-to-t from-red-700 to-red-400 rounded-full cursor-pointer'>
                <span className='text-[13px] sm:text-[15px]'>محصولات بیشتر</span>
            </div>
        </div>
    )
}

export default Pagination
