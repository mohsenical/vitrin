import Link from 'next/link';

import { dashboardNavigation } from '@/data/dashboard';
import { usePathname } from 'next/navigation';

import { FiX, FiLogOut } from "react-icons/fi";


function DashboardSidebar({ closeSidbar, isOpen }) {

    const pathname = usePathname();

    return (
        <aside className={`overflow-y-auto hide-scrollbar fixed right-0 top-0 z-50 flex h-screen w-[270px] flex-col border-l border-gray-100 bg-white transition-transform duration-300 lg:translate-x-0 ${isOpen ? "translate-x-0" : "translate-x-full"}`}>
            <div className="flex h-[85px] items-center justify-between border-b border-gray-100 px-6">
                <Link href="/dashboard" className="flex items-center justify-center gap-3">
                    <div className="flex items-center justify-center h-11 w-11 rounded-xl bg-red-600  ">
                        <span className='text-[]15px] font-bold text-white'>V</span>
                    </div>

                    <div className='flex flex-col gap-y-1.5'>
                        <h1 className="text-[18px] font-bold tracking-tight text-gray-800">ویترین</h1>
                        <p className="text-[12px] text-gray-400">پنل مدیریت فروشگاه</p>
                    </div>
                </Link>

                <button onClick={closeSidbar} className="text-gray-400 lg:hidden cursor-pointer" aria-label="بستن">
                    <FiX size={22} />
                </button>
            </div>

            <nav className="flex-1 space-y-8 overflow-y-auto px-4 py-6">
                {
                    dashboardNavigation.map((group) => (
                        <div key={group.title}>
                            <div className='flex flex-col gap-y-2'>
                                <h3 className="px-3 text-[13px] font-bold text-gray-800">{group.title}</h3>
                                <div className="space-y-1.5">
                                    {
                                        group.items.map((item) => {
                                            const Icon = item.icon;
                                            const active = pathname === item.href;
                                            return (
                                                <Link key={item.href} href={item.href} onClick={closeSidbar}
                                                    className={`flex items-center justify-between rounded-xl px-3 py-3 text-[12px] transition ${active ? "bg-red-50 text-red-600" : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"}`}>
                                                    <span className="flex items-center gap-3">
                                                        <Icon size={19} />
                                                        {item.title}
                                                    </span>
                                                    {active && <span className="h-1.5 w-1.5 rounded-full bg-red-600" />}
                                                </Link>
                                            );
                                        })
                                    }
                                </div>
                            </div>
                        </div>
                    ))}
            </nav>

            <div className="border-t border-gray-100 p-4 cursor-pointer" title='خروج'>
                <div className="flex items-center gap-3 rounded-xl bg-gray-50 p-3">
                    <div className="flex flex-col gap-y-2 w-full">
                        <p className="truncate text-[14px] font-bold text-gray-800">مدیر فروشگاه</p>
                        <p className="text-[12px] text-gray-400">خروج از حساب</p>
                    </div>
                    <button title="خروج" className="text-gray-400 transition hover:text-red-600"><FiLogOut size={18} /></button>
                </div>
            </div>
        </aside>
    )
}

export default DashboardSidebar
