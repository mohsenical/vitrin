import React from 'react'

import Footer from "@/components/modules/Footer";
import FooterMobile from "@/components/modules/FooterMobile";
import TopBar from "@/components/modules/TopBar";

import FinalSubmission from '@/components/templates/basket/FinalSubmission';
import BasketItems from '@/components/templates/basket/BasketItems';
import Proposal from '@/components/modules/Proposal'
import FinalSubmissionMobile from '@/components/templates/basket/FinalSubmissionMobile';
import MobileHeadersBasket from '@/components/templates/basket/MobileHeadersBasket';
import EmptyBasket from '@/components/templates/basket/EmptyBasket';


export const metadata = {
    title: "سبد خرید",
}


function index() {
    return (
        <div>
            <TopBar />

            {/* Header Section Mobile */}
            <MobileHeadersBasket />

            <div className="flex flex-col justify-center items-center gap-y-1 bg-white md:mt-2 mx-auto">

                <div className='flex flex-col sm:flex-row gap-x-1 w-full sm:w-[99%] md:w-[80%]'>
                    {/* * Content * */}
                    <BasketItems />

                    {/* * Sidebar * */}
                    <FinalSubmission />
                    <FinalSubmissionMobile />

                </div>


                {/* EmptyBasket */}
                {/* <div className="flex flex-col justify-center items-center gap-y-1 w-full bg-white mt-5 md:mt-2 rounded-md border border-gray-300">
                    <EmptyBasket />
                </div> */}


                <div className='w-full flex justify-center items-center'>
                    <Proposal sectiontitle="بازدید های اخیر" />
                </div >
            </div >



            <Footer />
            <FooterMobile />
        </div>
    )
}

export default index


