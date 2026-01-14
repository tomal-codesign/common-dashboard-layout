import { Separator } from "../ui/separator"
import { SidebarInset, SidebarProvider, SidebarTrigger } from "../ui/sidebar"

const LayoutSkeleton = () => {
    return (
        <SidebarProvider>
            {/* Sidebar Skeleton */}
            <div className="w-[17rem] bg-[linear-gradient(180deg,_#16173B_0%,_#282A63_100%)] min-h-screen animate-pulse" />

            <SidebarInset>
                {/* Header Skeleton */}
                <header className="sticky top-0 overflow-hidden flex justify-between px-4 bg-white/40 backdrop-blur-lg h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear">
                    {/* Decorative elements */}
                    <div className="absolute left-0 bottom-[-20px] -rotate-45 z-0 w-28 h-14 bg-[#ABFF77]/60 blur-3xl"></div>
                    <div className="absolute right-0 top-[-20px] -rotate-45 z-0 w-28 h-14 bg-[#00FFB7]/60 blur-3xl"></div>

                    <div className="flex items-center gap-2 relative z-10">
                        <SidebarTrigger className="-ml-1" />
                        <Separator orientation="vertical" className="mr-2 data-[orientation=vertical]:h-4" />
                        <div className="space-y-1">
                            <div className="w-24 h-3 bg-gray-300 rounded" />
                            <div className="w-32 h-4 bg-gray-300 rounded" />
                        </div>
                    </div>

                    {/* Right side button skeleton */}
                    <div className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-gray-300 rounded-full" />
                    </div>
                </header>

                {/* Main content skeleton */}
                <div className="p-4 space-y-4 animate-pulse">
                    {/* Grid of cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {Array.from({ length: 6 }).map((_, i) => (
                            <div key={i} className="h-48 bg-gray-200 rounded-lg" />
                        ))}
                    </div>
                </div>
            </SidebarInset>
        </SidebarProvider>
    )
}

export default LayoutSkeleton