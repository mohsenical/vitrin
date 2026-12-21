import {
  FiGrid, FiLayers, FiPackage, FiMessageSquare, FiMapPin, FiMail,
  FiFileText, FiBell, FiPercent, FiShoppingBag, FiUsers, FiHeadphones, FiPhone
} from "react-icons/fi";

export const dashboardNavigation = [
  { title: "مدیریت اصلی", items: [
    { title: "داشبورد", href: "/dashboard", icon: FiGrid },
    { title: "دسته‌بندی‌ها", href: "/dashboard/categories", icon: FiLayers },
    { title: "محصولات", href: "/dashboard/products", icon: FiPackage },
    { title: "سفارش‌ها", href: "/dashboard/orders", icon: FiShoppingBag },
    { title: "فروشندگان", href: "/dashboard/sellers", icon: FiUsers },
  ]},
  { title: "ارتباط و محتوا", items: [
    { title: "نظرات کاربران", href: "/dashboard/comments", icon: FiMessageSquare },
    { title: "تماس با ما", href: "/dashboard/contact-us", icon: FiPhone },
    { title: "موقعیت‌ها", href: "/dashboard/locations", icon: FiMapPin },
    { title: "خبرنامه", href: "/dashboard/newsletter", icon: FiMail },
    { title: "یادداشت‌ها", href: "/dashboard/notes", icon: FiFileText },
  ]},
  { title: "سایر امکانات", items: [
    { title: "اعلان‌ها", href: "/dashboard/notifications", icon: FiBell },
    { title: "تخفیف‌ها", href: "/dashboard/discounts", icon: FiPercent },
    { title: "تیکت‌های پشتیبانی", href: "/dashboard/tickets", icon: FiHeadphones },
  ]},
];

export const dashboardStats = [
  { title: "کل فروش", value: "۱۲۸,۵۰۰,۰۰۰", unit: "تومان", change: "+۱۲.۸٪", positive: true, icon: "wallet", color: "blue" },
  { title: "سفارش‌های ثبت‌شده", value: "۱,۲۸۴", unit: "سفارش", change: "+۸.۲٪", positive: true, icon: "shopping", color: "red" },
  { title: "محصولات فعال", value: "۳۶۵", unit: "محصول", change: "+۴.۵٪", positive: true, icon: "package", color: "purple" },
  { title: "کاربران", value: "۲,۴۸۰", unit: "کاربر", change: "-۲.۱٪", positive: false, icon: "users", color: "orange" },
];

export const salesData = [
  { day: "شنبه", value: 35 }, { day: "یکشنبه", value: 55 },
  { day: "دوشنبه", value: 42 }, { day: "سه‌شنبه", value: 75 },
  { day: "چهارشنبه", value: 58 }, { day: "پنجشنبه", value: 90 },
  { day: "جمعه", value: 68 },
];

export const recentOrders = [
  { id: "#VTR-1024", customer: "علی محمدی", product: "گوشی موبایل سامسونگ", amount: "۲۵,۸۰۰,۰۰۰", status: "تکمیل شده" },
  { id: "#VTR-1023", customer: "محمد رضایی", product: "هدفون بی‌سیم", amount: "۳,۴۵۰,۰۰۰", status: "در حال پردازش" },
  { id: "#VTR-1022", customer: "سارا احمدی", product: "لپ‌تاپ ایسوس", amount: "۴۲,۰۰۰,۰۰۰", status: "در انتظار پرداخت" },
  { id: "#VTR-1021", customer: "رضا کریمی", product: "ساعت هوشمند", amount: "۶,۲۰۰,۰۰۰", status: "تکمیل شده" },
];
