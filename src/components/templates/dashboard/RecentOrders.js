import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import { recentOrders } from "@/data/dashboard";

const statusStyles = {
  "تکمیل شده": "bg-green-50 text-green-600",
  "در حال پردازش": "bg-blue-50 text-blue-600",
  "در انتظار پرداخت": "bg-orange-50 text-orange-600",
};

export default function RecentOrders() {
  return (
    <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white">
      <div className="flex items-center justify-between border-b border-gray-100 p-5">
        <div className="flex flex-col gap-y-1.5">
          <h3 className="text-[15px] font-bold text-gray-900">آخرین سفارش‌ها</h3>
          <p className="mt-1 text-[12px] text-gray-400">جدیدترین سفارش‌های ثبت‌شده</p>
        </div>

        <Link href="/dashboard/orders" className="flex items-center gap-2  text-red-600 transition hover:text-red-700">
          <span className="text-[13px] font-bold">مشاهده همه</span>
          <FiArrowLeft size={15} />
        </Link>
      </div>

      <div className="overflow-x-auto ">
        <table className="w-full min-w-[650px] text-right">

          <thead>
            <tr className="bg-gray-50 text-gray-400">
              <th className="px-5 py-4  *:text-[14px] *:truncate">
                <span>شناسه سفارش</span>
              </th>
              <th className="px-5 py-4 *:text-[14px] *:truncate">
                <span>مشتری</span>
              </th>
              <th className="px-5 py-4 *:text-[14px] *:truncate">
                <span>محصول</span>
              </th>
              <th className="px-5 py- *:text-[14px] *:truncate">
                <span>مبلغ</span>
              </th>
              <th className="px-5 py-4 *:text-[14px] *:truncate">
                <span>وضعیت</span>
              </th>
            </tr>
          </thead>

          <tbody>
            {recentOrders.map((order) => (
              <tr key={order.id} className="border-t border-gray-50 ">
                <td className="px-5 py-4 *:text-[13px] truncate transition hover:bg-gray-50/70 font-bold text-gray-700">
                  <span>{order.id}</span>
                </td>
                <td className="px-5 py-4 *:text-[13px] truncate transition hover:bg-gray-50/70 text-gray-600">
                  <span>{order.customer}</span>
                </td>
                <td className="px-5 py-4 *:text-[13px] truncate transition hover:bg-gray-50/70 text-gray-600">
                  <span>{order.product}</span>
                </td>
                <td className="whitespace-nowrap px-5 py-4 *:text-[13px] truncate font-bold text-gray-800">
                  <span>{order.amount} تومان</span>
                </td>
                <td className="px-5 py-4 *:text-[13px] truncate transition hover:bg-gray-50/70">
                  <div className={`w-fit px-2.5 py-1.5 rounded-lg ${statusStyles[order.status] || "bg-gray-100 text-gray-600"}`}>
                    <span className="text-[13px] font-bold">{order.status}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </section>
  );
}
