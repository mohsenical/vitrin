import { salesData } from "@/data/dashboard";
import { FiTrendingUp } from "react-icons/fi";

export default function SalesChart() {
  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-5 sm:p-6">

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col gap-y-2">
          <h3 className="text-[15px] font-bold text-gray-900">آمار فروش</h3>
          <p className="mt-1 text-[12px] text-gray-400">گزارش فروش در طول هفته</p>
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-green-50 px-3 py-2 font-bold text-green-600">
          <FiTrendingUp size={15} />
          <span className="text-[12px]">روند فروش</span>
        </div>
      </div>

      <div className="mt-8 flex h-52 items-end justify-between gap-3 border-b border-gray-100 pb-2">
        {salesData.map((item, index) => (
          <div key={item.day} className="group flex h-full flex-1 flex-col items-center justify-end gap-3">
            <div className="relative flex h-full w-full items-end justify-center">
              <div style={{ height: `${item.value}%` }} title={`${item.value}%`} className={`w-full max-w-10 rounded-t-lg transition-all duration-300 group-hover:bg-red-600 ${index === 5 ? "bg-red-600" : "bg-red-100"}`} />
            </div>
            <span className="whitespace-nowrap text-[10px] text-gray-400 sm:text-[12px]">{item.day}</span>
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between">
        <span className="text-[12px] text-gray-400">مجموع فروش این هفته</span>
        <span className="text-[15px]  text-gray-900">۸۵,۴۰۰,۰۰۰ تومان</span>
      </div>
    </section>
  );
}
