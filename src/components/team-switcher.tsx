import * as React from "react"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"
import logo from "../assets/logo.png"

export function TeamSwitcher() {
  // const { isMobile } = useSidebar()
  // const [activeTeam, setActiveTeam] = React.useState(teams[0])

  // if (!activeTeam) {
  //   return null
  // }

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton
          size="lg"
          className="data-[state=open]:bg-sidebar-accent  hover:bg-none"
        >
          <div className="flex w-[46px] h-[46px] items-center justify-center">
            {/* <activeTeam.logo className="size-4" /> */}
            <img
              src={logo}
              alt="BKMEA Logo"
              className="w-full object-contain"
            />
          </div>
          <div className="grid flex-1 text-left text-[30px] text-white font-bold leading-tight">
            <span className="truncate font-semibold">
              BKMEA
            </span>
          </div>
          {/* <SidebarTrigger className="-ml-1" /> */}
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu >
  )
}
