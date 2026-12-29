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
        <div className='sticky top-20 -z-1'>
            <Swiper
                loop={true}
                autoplay={{
                    delay: 3000,
                }}
                pagination={{
                    dynamicBullets: true,
                }}

                modules={[Autoplay, Pagination]}
                className="hero-slider w-[98%] sm:w-full h-40 sm:h-55 md:h-90 xl:h-120 my-0 sm:m-1 rounded-xl"
            >
                <SwiperSlide className='px-0.5 rounded-md overflow-hidden' >
                    <Link href="/">
                        <img className='w-full h-full object-center object-cover' src='Images/Baner/Baner-1.webp' alt='Baner-1' />
                    </Link>
                </SwiperSlide>

                <SwiperSlide className='px-0.5 rounded-md overflow-hidden' >
                    <Link href="/">
                        <img className='w-full h-full object-center object-cover' src='Images/Baner/Baner-2.webp' alt='Baner-2' />
                    </Link>
                </SwiperSlide >

                <SwiperSlide className='px-0.5 rounded-md overflow-hidden' >
                    <Link href="/">
                        <img className='w-full h-full object-center object-cover' src='Images/Baner/Baner-3.webp' alt='Baner-3' />
                    </Link>
                </SwiperSlide >

                <SwiperSlide className='px-0.5 rounded-md overflow-hidden' >
                    <Link href="/">
                        <img className='w-full h-full object-center object-cover' src='Images/Baner/Baner-4.webp' alt='Baner-4' />
                    </Link>
                </SwiperSlide >
            </Swiper >
        </div>
    )
}

export default Baner


