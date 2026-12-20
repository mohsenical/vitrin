import Card from '@/components/modules/Card'
import Pagination from '@/components/modules/Pagination'
import SectionTitle from '@/components/modules/SectionTitle'
import React from 'react'

function Products() {
    return (
        <>
            <div className='sm:w-full sm:rounded-md relative mb-4'>
                <div className=' w-full px-1'>

                    {/* SectionTitle */}
                    <SectionTitle sectiontitle="پیشنهادات ما" />

                    {/* Product */}
                    <div>
                        <div className='w-full h-5 bg-red-500'>

                        </div>

                        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-1 w-full *:flex *:justify-center *:items-center py-2'>
                            <Card image="product-1.webp" alt="product-1" />
                            <Card image="product-2.webp" alt="product-2" />
                            <Card image="product-3.webp" alt="product-3" />
                            <Card image="product-4.webp" alt="product-4" />
                            <Card image="product-5.webp" alt="product-5" />
                            <Card image="product-6.webp" alt="product-6" />
                            <Card image="product-7.webp" alt="product-7" />
                            <Card image="product-8.webp" alt="product-8" />
                            <Card image="product-9.webp" alt="product-9" />
                            <Card image="product-10.webp" alt="product-10" />
                        </div>
                    </div>

                    <Pagination />
                </div>
            </div>

        </>


    )
}

export default Products
