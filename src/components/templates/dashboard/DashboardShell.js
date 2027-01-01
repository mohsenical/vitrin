"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { FiMenu, FiX, FiLogOut, FiBell, FiSearch } from "react-icons/fi";
import { dashboardNavigation } from "@/data/dashboard";

export default function DashboardShell({ children }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div dir="rtl" className="min-h-screen bg-[#f8f9fb] text-gray-800">
      {sidebarOpen && (
        <button aria-label="بستن منو" onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden" />
      )}

      {/* SideBar */}
      <aside className={`overflow-y-auto hide-scrollbar fixed right-0 top-0 z-50 flex h-screen w-[270px] flex-col border-l border-gray-100 bg-white transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "translate-x-full"}`}>
        <div className="flex h-[85px] items-center justify-between border-b border-gray-100 px-6">
          <Link href="/dashboard" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-600 text-xl font-black text-white">
              V
            </div>

            <div>
              <h1 className="text-xl font-black tracking-tight text-gray-900">VITRIN</h1>
              <p className="mt-0.5 text-[10px] text-gray-400">پنل مدیریت فروشگاه</p>
            </div>
          </Link>

          <button onClick={() => setSidebarOpen(false)} className="text-gray-400 lg:hidden" aria-label="بستن">
            <FiX size={22} />
          </button>
        </div>

        <nav className="flex-1 space-y-7 overflow-y-auto px-4 py-6">
          {
            dashboardNavigation.map((group) => (
              <div key={group.title}>
                <h3 className="mb-3 px-3 text-[11px] font-bold text-gray-400">{group.title}</h3>
                <div className="space-y-1">
                  {
                    group.items.map((item) => {
                      const Icon = item.icon;
                      const active = pathname === item.href;
                      return (
                        <Link key={item.href} href={item.href} onClick={() => setSidebarOpen(false)}
                          className={`flex items-center justify-between rounded-xl px-3 py-3 text-[13px] font-medium transition ${active ? "bg-red-50 text-red-600" : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"}`}>
                          <span className="flex items-center gap-3"><Icon size={19} />{item.title}</span>
                          {active && <span className="h-1.5 w-1.5 rounded-full bg-red-600" />}
                        </Link>
                      );
                    })
                  }
                </div>
              </div>
            ))}
        </nav>

        <div className="border-t border-gray-100 p-4">
          <div className="flex items-center gap-3 rounded-xl bg-gray-50 p-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-100 font-bold text-red-600">A</div>
            <div className="min-w-0 flex-1"><p className="truncate text-xs font-bold text-gray-800">مدیر فروشگاه</p><p className="mt-1 text-[10px] text-gray-400">مدیر کل</p></div>
            <button title="خروج" className="text-gray-400 transition hover:text-red-600"><FiLogOut size={18} /></button>
          </div>
        </div>
      </aside>

      {/* Headers */}
      <div className="min-h-screen lg:mr-[270px]">
        <header className="sticky top-0 z-30 flex h-[85px] items-center justify-between border-b border-gray-100 bg-white/90 px-5 backdrop-blur-xl sm:px-8">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="rounded-xl border border-gray-200 p-2 text-gray-600 lg:hidden" aria-label="باز کردن منو"><FiMenu size={21} /></button>
            <div>
              <h2 className="text-sm font-bold text-gray-900 sm:text-base">پنل مدیریت ویترین</h2>
              <p className="mt-1 hidden text-[11px] text-gray-400 sm:block">مدیریت هوشمند فروشگاه شما</p>
            </div>

          </div>
          <div className="flex items-center gap-3 sm:gap-5">
            <div className="hidden items-center gap-2 rounded-xl bg-gray-50 px-4 py-2.5 md:flex">
              <FiSearch className="text-gray-400" size={17} />
              <input placeholder="جستجو در داشبورد..." className="w-44 bg-transparent text-xs outline-none placeholder:text-gray-400" />
            </div>

            <button aria-label="اعلان‌ها" className="relative rounded-xl border border-gray-100 p-2.5 text-gray-500 transition hover:bg-red-50 hover:text-red-600">
              <FiBell size={19} /><span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-red-600" />
            </button>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-50 font-bold text-red-600">
              A
            </div>
          </div>
        </header>
        <main className="mx-auto w-full max-w-[1600px] p-5 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
