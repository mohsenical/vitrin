
"use client";

import { useState } from "react";
import Image from "next/image";
import {
    FiChevronLeft,
    FiChevronRight,
    FiMaximize2,
} from "react-icons/fi";

const images = [
    "/Images/SingleProduct/iphone-1.webp",
    "/Images/SingleProduct/iphone-2.webp",
    "/Images/SingleProduct/iphone-3.webp",
    "/Images/SingleProduct/iphone-4.webp",
    "/Images/SingleProduct/iphone-1.webp",
    "/Images/SingleProduct/iphone-2.webp",
    "/Images/SingleProduct/iphone-3.webp",
    "/Images/SingleProduct/iphone-4.webp",

]

export default function ProductGallery({ }) {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isZoomOpen, setIsZoomOpen] = useState(false);

    if (!images.length) return null;

    const nextImage = () => {
        setActiveIndex((prev) => (prev + 1) % images.length);
    };

    const prevImage = () => {
        setActiveIndex(
            (prev) => (prev - 1 + images.length) % images.length
        );
    };

    return (
        <div className="w-full space-y-4" dir="rtl">

            {/* Main Image */}
            <div className="group relative aspect-square overflow-hidden rounded-2xl bg-gray-50 sm:aspect-[4/3]">

                <Image
                    src={images[activeIndex]}
                    alt={`تصویر محصول ${activeIndex + 1}`}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="cursor-zoom-in object-contain p-4 sm:p-8 transition-transform duration-500 group-hover:scale-105"
                    onClick={() => setIsZoomOpen(true)}
                />

                {/* Zoom Button */}
                <button
                    type="button"
                    onClick={() => setIsZoomOpen(true)}
                    aria-label="بزرگنمایی تصویر"
                    className="absolute left-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-gray-700 shadow-sm transition hover:bg-black hover:text-white"
                >
                    <FiMaximize2 size={18} />
                </button>

                {/* Navigation */}
                {images.length > 1 && (
                    <>
                        <button
                            type="button"
                            onClick={prevImage}
                            aria-label="تصویر قبلی"
                            className="absolute right-3 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-gray-800 shadow-sm transition hover:bg-black hover:text-white"
                        >
                            <FiChevronRight size={22} />
                        </button>

                        <button
                            type="button"
                            onClick={nextImage}
                            aria-label="تصویر بعدی"
                            className="absolute left-3 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-gray-800 shadow-sm transition hover:bg-black hover:text-white"
                        >
                            <FiChevronLeft size={22} />
                        </button>
                    </>
                )}

                {/* Image Counter */}
                <div className="absolute bottom-4 left-4 rounded-full bg-black/60 px-3 py-1 text-xs text-white backdrop-blur-sm">
                    {activeIndex + 1} / {images.length}
                </div>
            </div>

            {/* Thumbnails */}
            <div className="flex gap-3 overflow-x-auto pb-2 ">
                {images.map((image, index) => (
                    <button
                        key={`${image}-${index}`}
                        type="button"
                        onClick={() => setActiveIndex(index)}
                        aria-label={`نمایش تصویر ${index + 1}`}
                        aria-pressed={activeIndex === index}
                        className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 bg-gray-50 transition-all duration-300 sm:h-24 sm:w-24 ${activeIndex === index
                            ? "border-black opacity-100"
                            : "border-transparent opacity-60 hover:opacity-100"
                            }`}
                    >
                        <Image
                            src={image}
                            alt={`تصویر کوچک ${index + 1}`}
                            fill
                            sizes="96px"
                            className="object-contain p-2"
                        />
                    </button>
                ))}
            </div>

            {/* Fullscreen Image */}
            {isZoomOpen && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 z-995"
                    onClick={() => setIsZoomOpen(false)}
                >
                    <button
                        type="button"
                        onClick={() => setIsZoomOpen(false)}
                        aria-label="بستن تصویر"
                        className="absolute right-5 top-5 z-20 text-3xl text-white"
                    >
                        ×
                    </button>

                    <div className="relative h-[85vh] w-full max-w-5xl">
                        <Image
                            src={images[activeIndex]}
                            alt="تصویر بزرگ محصول"
                            fill
                            sizes="100vw"
                            className="object-contain"
                        />
                    </div>
                </div>
            )}
        </div>
    );
}