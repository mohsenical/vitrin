"use client"


import Link from "next/link";
import { FiHome, FiArrowRight, FiAlertCircle } from "react-icons/fi";

export default function NotFound() {
    return (
        <main
            dir="rtl"
            className="flex min-h-screen w-full items-center justify-center bg-white px-5 text-center"
        >
            <section className="mx-auto flex w-full max-w-lg flex-col items-center justify-center text-center">

                <div className="w-full flex justify-center items-center">
                    <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-600">
                        <FiAlertCircle size={27} />
                    </div>
                </div>

                <h1 className="text-[120px] font-black leading-none tracking-tighter text-red-600 sm:text-[150px]">
                    404
                </h1>

                <h2 className="mt-7 w-full text-center text-2xl font-extrabold text-gray-900">
                    صفحه مورد نظر پیدا نشد!
                </h2>

                <div className="flex justify-center items-center mx-auto mt-4 w-full max-w-sm text-center *:text-sm *:leading-7 text-gray-500">
                    <span>متأسفانه صفحه‌ای که به دنبال آن هستید وجود ندارد  یا ممکن است آدرس آن تغییر کرده باشد.</span>
                </div>

                <div className="mt-9 flex w-full flex-col items-center justify-center gap-3 sm:flex-row">
                    <Link
                        href="/"
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-red-700 sm:w-auto"
                    >
                        <FiHome size={18} />
                        صفحه اصلی
                    </Link>

                    <button
                        onClick={() => window.history.back()}
                        className="flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 px-7 py-3.5 text-sm font-bold text-gray-700 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 sm:w-auto"
                    >
                        <FiArrowRight size={18} />
                        بازگشت به صفحه قبل
                    </button>
                </div>

            </section>
        </main>
    );
}
