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
        <div><h3 className="text-sm font-bold text-gray-900">آخرین سفارش‌ها</h3><p className="mt-1 text-xs text-gray-400">جدیدترین سفارش‌های ثبت‌شده</p></div>
        <Link href="/dashboard/orders" className="flex items-center gap-2 text-xs font-bold text-red-600 transition hover:text-red-700">مشاهده همه <FiArrowLeft size={15} /></Link>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[650px] text-right">
          <thead><tr className="bg-gray-50 text-[11px] text-gray-400"><th className="px-5 py-4 font-medium">شناسه سفارش</th><th className="px-5 py-4 font-medium">مشتری</th><th className="px-5 py-4 font-medium">محصول</th><th className="px-5 py-4 font-medium">مبلغ</th><th className="px-5 py-4 font-medium">وضعیت</th></tr></thead>
          <tbody>{recentOrders.map((order) => (
            <tr key={order.id} className="border-t border-gray-50 text-xs transition hover:bg-gray-50/70">
              <td className="px-5 py-4 font-bold text-gray-700">{order.id}</td><td className="px-5 py-4 text-gray-600">{order.customer}</td><td className="px-5 py-4 text-gray-600">{order.product}</td><td className="whitespace-nowrap px-5 py-4 font-bold text-gray-800">{order.amount} تومان</td>
              <td className="px-5 py-4"><span className={`whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[10px] font-bold ${statusStyles[order.status] || "bg-gray-100 text-gray-600"}`}>{order.status}</span></td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </section>
  );
}
