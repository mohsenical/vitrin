import "./globals.css";



export const metadata = {
  title: {
    default: "ویترین",
    template: "%s | ویترین",
    absolute: ""
  }
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`h-full antialiased w-full`}
    >
      <body dir="rtl" className="flex flex-col">{children}</body>
    </html>
  );
}
