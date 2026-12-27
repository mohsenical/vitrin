import React from 'react'

import Footer from "@/components/modules/Footer";
import FooterMobile from "@/components/modules/FooterMobile";
import TopBar from "@/components/modules/TopBar";

import HeaderSingleProduct from '@/components/templates/singleProduct/HeaderSingleProduct';
import ImagesProduct from '@/components/templates/singleProduct/ImagesProduct';
import AddToBasket from '@/components/templates/singleProduct/AddToBasket';
import HeaderProductDetail from '@/components/templates/singleProduct/HeaderProductDetail';
import ContentDetailsProduct from '@/components/templates/singleProduct/ContentDetailsProduct';
import SingleProductsContarct from '@/components/modules/SingleProductsContarct';
import Sellers from '@/components/templates/singleProduct/Sellers';
import MiniCard from '@/components/templates/singleProduct/MiniCard';
import Proposal from '@/components/modules/Proposal';
import Offer from '@/components/templates/index/Offer';
import TopbarMobile from '@/components/templates/index/TopbarMobile';
import Link from 'next/link';

export const metadata = {
    title: "محصول 14568",
}


function layout({ children }) {
    return (
        <div>
            <TopBar />
            <TopbarMobile />

            <div className='w-full sm:px-2 sm:my-2'>
                <HeaderSingleProduct />

                {/* Body */}
                <div className='flex flex-col md:flex-row justify-between px-0 sm:px-1 gap-x-3 w-full'>
                    <div className='w-full md:w-[35%] pt-2 bg-white'>
                        <ImagesProduct />
                    </div>

                    {/* Details Products & Add to basket */}
                    <div className='flex flex-col justify-between items-center md:w-[65%] w-full h-full bg-red-200 md:bg-white'>
                        <HeaderProductDetail />

                        <div className='flex justify-between gap-x-2 w-full relative'>
                            <ContentDetailsProduct />
                            <AddToBasket />
                        </div>
                    </div>
                </div >

                {/* Contract  */}
                <div className='hidden sm:grid grid-cols-5 w-full px-2 py-2 my-2 *:flex *:justify-center *:items-center *:gap-x-0.5 grayscale-100 opacity-50'>
                    <SingleProductsContarct image="days-return.svg" sectiontitle="هفت روز زمانت بازگشت کالا" />
                    <SingleProductsContarct image="express-delivery.svg" sectiontitle="امکان تحویل اکسپرس" />
                    <SingleProductsContarct image="cash-on-delivery.svg" sectiontitle="هفت روز زمانت بازگشت کالا" />
                    <SingleProductsContarct image="original-products.svg" sectiontitle="زمانت اصل بودن کالا" />
                    <SingleProductsContarct image="support.svg" sectiontitle="امکان پرداخت درب محل" />
                </div>

                <div className='w-full border-2 border-gray-200 my-0 md:my-2'></div>

                {/* Sellers Table */}
                <Sellers />


                {/* Show Detail Products */}
                <div className='flex justify-start items-center w-full border-b border-gray-300 px-2 *:py-1 *:px-4 mt-1 transition-all *:transition-all *:cursor-pointer'>
                    <Link href="/products/react/reviewOfExpertise" className='border-b-4 border-red-500 *:text-red-500 rounded-sm  *:transition-all'>
                        <span className='text-[14px] font-bold text-gray-600'>بررسی تخصصی</span>
                    </Link>

                    <Link href="/products/react/specifications" className='hover:border-b-4 hover:border-red-500 hover:*:text-red-500 hover:rounded-sm *:transition-all'>
                        <span className='text-[14px] font-bold text-gray-600'>مشخصات</span>
                    </Link>

                    <Link href="/products/react/comments" className='hover:border-b-4 hover:border-red-500 hover:*:text-red-500 hover:rounded-sm *:transition-all'>
                        <span className='text-[14px] font-bold text-gray-600'>دیدگاه ها</span>
                    </Link>

                </div>

                <div className='flex w-full gap-x-2 px-2'>
                    {children}

                    <MiniCard />
                </div>

                <div className='flex flex-col gap-y-2 w-[full] mx-auto my-2'>
                    <Offer />
                    <Proposal sectiontitle="کالاهای مشابه" />
                </div>
            </div >

            <Footer />
            <FooterMobile />
        </div>
    )
}

export default layout


