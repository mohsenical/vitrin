"use client"

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';


import { Autoplay, Pagination } from 'swiper/modules';
import Link from 'next/link';

function Baner() {
    return (
        <>
            <Swiper
                loop={true}
                autoplay={{
                    delay: 3000,
                }}
                pagination={{
                    dynamicBullets: true,
                }}

                modules={[Autoplay]}
                className="w-[99%] h-50 sm:h-60 md:h-120 my-0 sm:m-1"
            >
                <SwiperSlide className='px-0.5 rounded-md overflow-hidden' >
                    <Link href="/">
                        <img className='w-full h-full object-center object-contain' src='Images/Baner/Baner-1.webp' alt='Baner-1' />
                    </Link>
                </SwiperSlide>

                <SwiperSlide className='px-0.5 rounded-md overflow-hidden' >
                    <Link href="/">
                        <img className='w-full h-full object-center object-contain' src='Images/Baner/Baner-2.webp' alt='Baner-2' />
                    </Link>
                </SwiperSlide >

                <SwiperSlide className='px-0.5 rounded-md overflow-hidden' >
                    <Link href="/">
                        <img className='w-full h-full object-center object-contain' src='Images/Baner/Baner-3.webp' alt='Baner-3' />
                    </Link>
                </SwiperSlide >

                <SwiperSlide className='px-0.5 rounded-md overflow-hidden' >
                    <Link href="/">
                        <img className='w-full h-full object-center object-contain' src='Images/Baner/Baner-4.webp' alt='Baner-4' />
                    </Link>
                </SwiperSlide >
            </Swiper >
        </>
    )
}

export default Baner


