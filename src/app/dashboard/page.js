import Link from "next/link";
import { FiArrowLeft, FiCalendar } from "react-icons/fi";
import StatCard from "../../components/templates/dashboard/StatCard";
import SalesChart from "../../components/templates/dashboard/SalesChart";
import RecentOrders from "../../components/templates/dashboard/RecentOrders";
import { dashboardStats } from "../../data/dashboard";

export default function DashboardPage() {
  return (
    <div className="space-y-7">

      <div className="flex flex-col gap-y-4 sm:flex-row sm:items-center sm:justify-between sm:w-full">
        <div className="flex flex-col gap-y-1">
          <h1 className="text-[18px] font-bold text-gray-900 sm:text-2xl">سلام، به ویترین خوش آمدید!</h1>
          <p className="mt-2 text-[12px] leading-6 text-gray-400">در این قسمت می‌توانید وضعیت فروشگاه و عملکرد آن را مدیریت کنید.</p>
        </div>

        <div className="flex w-fit items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-xs text-gray-500">
          <FiCalendar size={16} />
          <span>گزارش کلی فروشگاه</span>
        </div>
      </div>

      <section>
        <h2 className="text-[15px] font-bold text-gray-800">آمار کلی فروشگاه</h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 mt-4">
          {dashboardStats.map((item) => <StatCard key={item.title} item={item} />)}
        </div>
      </section>

      <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <SalesChart />
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5">
          <h3 className="text-sm font-bold text-gray-900">دسترسی سریع</h3>
          <p className="mt-1 text-xs text-gray-400">مدیریت بخش‌های مهم فروشگاه</p>

          <div className="mt-5 space-y-3">
            {[
              { title: "افزودن محصول جدید", href: "/dashboard/products" },
              { title: "مدیریت سفارش‌ها", href: "/dashboard/orders" },
              { title: "ایجاد کد تخفیف", href: "/dashboard/discounts" },
              { title: "بررسی تیکت‌ها", href: "/dashboard/tickets" },
            ].map((item) => <Link key={item.href} href={item.href} className="flex items-center justify-between rounded-xl border border-gray-100 p-3 text-xs font-medium text-gray-600 transition hover:border-red-100 hover:bg-red-50 hover:text-red-600">{item.title}<FiArrowLeft size={16} /></Link>)}
          </div>

          <div className="mt-5 rounded-xl bg-red-50 p-4">
            <p className="text-xs font-bold text-red-700">ویترین، مدیریت آسان‌تر!</p>
            <p className="mt-2 text-[11px] leading-6 text-red-500">تمام بخش‌های فروشگاه خود را از یک پنل مدیریت کنید.</p>
          </div>
        </div>
      </section>
      <RecentOrders />
    </div>
  );
}
