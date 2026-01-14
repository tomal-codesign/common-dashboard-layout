import { AppSidebar } from "@/components/app-sidebar"
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuShortcut,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Separator } from "@/components/ui/separator"
import {
    SidebarInset,
    SidebarProvider,
    SidebarTrigger,
} from "@/components/ui/sidebar"
import { Icon } from "@iconify/react"
import { Suspense } from "react"
import { Outlet } from "react-router-dom";

export default function Page() {
    const data = {
        user: {
            name: "shadcn",
            email: "m@example.com",
            avatar: "/avatars/shadcn.jpg",
        },
        navMain: [
            {
                title: "Dashboard",
                url: "/",
                icon: "duo-icons:dashboard",
            },

            {
                title: "User Management",
                url: "#",
                icon: "duo-icons:dashboard",
                items: [
                    { title: "User Role", url: "/user-role" },
                    { title: "User List", url: "/user-list" },
                    { title: "Feature List", url: "/feature-list" },
                    { title: "Feature Assign", url: "/feature-assign" },
                ],
            },

            {
                title: "Master Data",
                url: "#",
                icon: "duo-icons:dashboard",
                items: [
                    { title: "Certification List", url: "/certification-list" },
                    { title: "Category Type", url: "/category-type" },
                    { title: "EPZ Creation", url: "/epz-creation" },
                ],
            },
            {
                title: "Factory Management",
                url: "#",
                icon: "duo-icons:dashboard",
                items: [
                    { title: "Factory Type", url: "/factory-type" },
                    { title: "Factory Onboarding", url: "/factory-onboarding" },
                ],
            },
            {
                title: "Question Module",
                url: "#",
                icon: "duo-icons:dashboard",
                items: [
                    { title: "Question Type", url: "/question-type" },
                    { title: "Question Creation", url: "/question-creation" },
                    { title: "Question Carry Forward", url: "/question-carry-forward" },
                ],
            },
            {
                title: "Answer Review & Verification",
                url: "/answer-review-verification",
                icon: "duo-icons:dashboard",
            },
            {
                title: "Factory Summary Report",
                url: "factory-summary-report",
                icon: "duo-icons:dashboard",
            },
        ]
    }
    return (
        <SidebarProvider>
            <AppSidebar data={data} />
            <SidebarInset>
                <header className="sticky top-0 overflow-hidden flex justify-between px-4 bg-white/40 backdrop-blur-lg h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
                    <div className="absolute left-0 bottom-[-20px] -rotate-45 z-0 w-28 h-14 bg-[#ABFF77]/60 blur-3xl"></div>
                    <div className="absolute right-0 top-[-20px] -rotate-45 z-0 w-28 h-14 bg-[#00FFB7]/60 blur-3xl"></div>
                    <div className="flex items-center gap-2 relative z-10">
                        <SidebarTrigger className="-ml-1" />
                        <Separator
                            orientation="vertical"
                            className="mr-2 data-[orientation=vertical]:h-4"
                        />
                        <div>
                            <p className="text-[var(--p-text)] text-xs">Welcome to BKMEA</p>
                            <h2 className="text-[var(--header-text)] text-lg font-medium">{data.user.name}</h2>
                        </div>
                    </div>
                    <div>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button className="h-10 w-10 !p-2 rounded-full bg-[#ffffff]/80 border-[#667085]/40 text-[#667085]" variant="outline"><Icon icon="si:notifications-alt-2-duotone" className="!w-5 !h-5" /></Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="w-56" align="start">
                                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                                <DropdownMenuGroup>
                                    <DropdownMenuItem>
                                        Profile
                                        <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem>
                                        Billing
                                        <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem>
                                        Settings
                                        <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem>
                                        Keyboard shortcuts
                                        <DropdownMenuShortcut>⌘K</DropdownMenuShortcut>
                                    </DropdownMenuItem>
                                </DropdownMenuGroup>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </header>
                <div className="p-4">
                    <Suspense fallback={<div>Loading page...</div>}>
                        <Outlet />
                    </Suspense>
                </div>
            </SidebarInset>
        </SidebarProvider>
    )
}
