import Categoreis from "@/components/templates/index/Categoreis";
import Baner from "@/components/templates/index/Baner";
import Offer from "@/components/templates/index/Offer";
import Stories from "@/components/templates/index/Stories";
import Advertisements from "@/components/templates/index/Advertisements";
import Products from "@/components/templates/index/Products";
import Proposal from "@/components/modules/Proposal";

import Footer from "@/components/modules/Footer";
import FooterMobile from "@/components/modules/FooterMobile";
import TopBar from "@/components/modules/TopBar";
import TopbarMobile from "@/components/templates/index/TopbarMobile";
import Brands from "@/components/templates/index/Brands";

export const metadata = {
  default: "ویترین",
  template: "%s | ویترین",
};

export default function Home() {
  return (
    <div className="">
      <TopBar />
      <TopbarMobile />
      <Baner />


      {/* Body Section */}
      <div className="mt-2 z-1 flex flex-col justify-center items-center gap-y-1 *:w-[99%] sm:*:w-[95%] md:*:w-[90%] XL:*:w-[80%] *:my-2 bg-white">
        <Brands />
        <Offer />
        <Categoreis />
        <Advertisements />
        <Products />
        <Proposal sectiontitle="محصولات پیشنهادی" />
        <Proposal sectiontitle="کالاهای مشابه" />
      </div >

      <Footer />
      <FooterMobile />
    </div>
  );
}
