"use client"
import { useState } from "react";

import DashboardHeader from "@/components/templates/dashboard/DashboardHeader";
import DashboardSidebar from "@/components/templates/dashboard/DashboardSidebar";

export default function DashboardShell({ children }) {

    const [isOpen, setIsOpen] = useState(false)

    const showSidbar = () => {
        setIsOpen(true)
    }

    const closeSidbar = () => {
        setIsOpen(false)
    }

    return (
        <>
            <DashboardSidebar
                isOpen={isOpen}
                closeSidbar={closeSidbar}
            />

            <div className="min-h-screen lg:mr-[270px]">

                <DashboardHeader
                    showSidbar={showSidbar}
                />

                <main className="mx-auto w-full max-w-[1600px] p-5 sm:p-8">{children}</main>
            </div>

        </>
    )
}
