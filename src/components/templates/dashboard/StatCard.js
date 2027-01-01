import { FiShoppingBag, FiPackage, FiUsers, FiDollarSign, FiTrendingUp, FiTrendingDown } from "react-icons/fi";

const icons = { wallet: FiDollarSign, shopping: FiShoppingBag, package: FiPackage, users: FiUsers };
const colors = { blue: "bg-blue-50 text-blue-600", red: "bg-red-50 text-red-600", purple: "bg-purple-50 text-purple-600", orange: "bg-orange-50 text-orange-600" };

export default function StatCard({ item }) {

  const Icon = icons[item.icon] || FiPackage;
  const TrendIcon = item.positive ? FiTrendingUp : FiTrendingDown;
  return (

    <article className="rounded-2xl border border-gray-100 bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-gray-100">

      <div className="flex items-center justify-center gap-x-2">
        <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${colors[item.color] || colors.red}`}>
          <Icon size={22} />
        </div>


        <div className="flex justify-between items-center w-full">
          <p className="mt-5 text-xs  text-gray-400">{item.title}</p>

          <span className={`flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-bold ${item.positive ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"}`}>
            <TrendIcon size={13} />
            {item.change}
          </span>
        </div>
      </div>

      <div className="mt-2 flex items-baseline gap-2">
        <h3 className="text-[20px] text-gray-900">{item.value}</h3>
        <span className="text-[12px] text-gray-400">{item.unit}</span>
      </div>
    </article>
  );
}
