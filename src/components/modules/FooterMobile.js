import React from 'react'

import MenuMobile from "@/components/modules/MenuMobile"

import { AiFillHome } from "react-icons/ai";
import { BiCategoryAlt } from "react-icons/bi";
import { RiShoppingCartLine } from "react-icons/ri";
import { FaUser } from "react-icons/fa";
import { IoIosContacts } from "react-icons/io";

function FooterMobile() {
    return (
        <div className='fixed bottom-7 right-[45px] z-10 sm:hidden flex justify-evenly w-[80%] p-0.5 sm:bg-none border-t border-t-gray-300 *:flex *:flex-col *:justify-center *:items-center *:cursor-pointer rounded-full backdrop-blur-2xl shadow-black/50 shadow-sm '>


            <MenuMobile href="/">
                <AiFillHome className='text-[22px] mb-0.5' />
                {/* <span className='text-[12px]'>خانه</span> */}
            </MenuMobile>

            <MenuMobile href="/category">
                <BiCategoryAlt className='text-[22px] mb-0.5' />
                {/* <span className='text-[12px]'>دسته بندی</span> */}
            </MenuMobile>

            <MenuMobile href="/contact-us">
                <IoIosContacts className='text-[22px] mb-0.5' />
                {/* <span className='text-[12px]'>دسته بندی</span> */}
            </MenuMobile>

            <MenuMobile href="/basket">
                <RiShoppingCartLine className='text-[22px] mb-0.5' />
                {/* <span className='text-[12px]'>خرید</span> */}
            </MenuMobile>

            <MenuMobile href="/register">
                <FaUser className='text-[22px] mb-0.5' />
                {/* <span className='text-[12px]'>ویترین من</span> */}
            </MenuMobile>
        </div>
    )
}

export default FooterMobile
