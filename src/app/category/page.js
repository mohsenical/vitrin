import React from 'react'

import FooterMobile from '@/components/modules/FooterMobile'
import TopBar from '@/components/modules/TopBar'
import TopbarMobile from '@/components/templates/index/TopbarMobile'


import SideBarCategory from '@/components/templates/Categories/SideBarCategory';
import CategoriesItems from '@/components/templates/Categories/CategoriesItems';

export const metadata = {
    title: "دسته بندی",
}

function page() {
    return (
        <>
            <TopBar />
            <TopbarMobile />

            <div className='flex justify-between h-screen'>
                <SideBarCategory />
                <CategoriesItems />
            </div>

            <FooterMobile />
        </>
    )
}

export default page
