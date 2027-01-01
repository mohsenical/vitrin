import DashboardSidebar from "@/components/templates/dashboard/DashboardSidebar";
import DashboardHeader from "@/components/templates/dashboard/DashboardHeader";

export default function DashboardLayout({ children }) {
  return (
    <>
      <DashboardSidebar />
      <div className="min-h-screen lg:mr-[270px]">
        <DashboardHeader />
        <main className="mx-auto w-full max-w-[1600px] p-5 sm:p-8">سلام</main>
      </div>

    </>
  );
}
