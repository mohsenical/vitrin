import FiltersProduct from '@/components/templates/products/FiltersProduct';
import TopbarProducts from '@/components/templates/products/TopbarProducts';
import CardProducts from '@/components/templates/products/CardProducts';
import Proposal from '@/components/modules/Proposal';
import Footer from '@/components/modules/Footer';
import FooterMobile from '@/components/modules/FooterMobile';
import TopBar from '@/components/modules/TopBar';
import TopbarMobile from '@/components/templates/index/TopbarMobile';
import FilteredProductsmobile from '@/components/templates/products/FilteredProductsmobile';

function index() {
    return (
        <div>
            <TopBar />
            <TopbarMobile />


            <div className='flex flex-col justify-center items-center py-1 sm:p-2'>
                <div className='flex flex-col gap-1 w-full sm:w-[98%] md:w-[93%] px-1 sm:px-1 md:px-5 py-2 sm:py-0'>

                    {/* TopBar */}
                    <TopbarProducts />


                    {/* Body */}
                    <div className='flex flex-col gap-y-3 gap-1 px-0 sm:px-1 mb-2'>

                        <FilteredProductsmobile />

                        <div className='flex'>
                            {/* selected filter */}
                            <FiltersProduct />

                            {/* Products */}
                            <CardProducts />
                        </div>
                    </div>
                </div>

                <div className='w-full sm:w-[96%] md:w-[89.5%] xl:w-[90%] mx-auto'>
                    <Proposal sectiontitle="محصولات پیشنهادی" />
                </div>
            </div>


            <Footer />
            <FooterMobile />
        </div>
    )
}

export default index
