"use client"

import { ChevronRight } from "lucide-react"
import { Icon } from "@iconify/react"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar"
import { NavLink } from "react-router-dom"

export function NavMain({
  items,
}: {
  items: {
    title: string
    url: string
    icon?: string
    isActive?: boolean
    items?: {
      title: string
      url: string
    }[]
  }[]
}) {
  return (
    <SidebarGroup>
      <SidebarGroupLabel className="text-white/60 font-normal" >Navigation</SidebarGroupLabel>
      <SidebarMenu>
        {items.map((item) => (
          <Collapsible
            key={item.title}
            asChild
            defaultOpen={item.isActive}
            className="group/collapsible"
          >
            <SidebarMenuItem>
              <CollapsibleTrigger asChild>
                {item.items ? (
                  <SidebarMenuButton className="!p-2 !h-auto hover:bg-white/10" tooltip={item.title}>
                    {item.icon && <Icon icon={item.icon} className="!w-[22px] !h-[22px] text-white" />}
                    {/* {item.icon && <item.icon />} */}
                    <span className="text-[15px] text-white font-normal">{item.title}</span>
                    <ChevronRight className="ml-auto text-white transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                  </SidebarMenuButton>
                ) : (
                  <SidebarMenuButton className="!p-2 !h-auto hover:bg-white/10" tooltip={item.title}>
                    <NavLink
                      to={item.url}
                      className={({ isActive }) =>
                        `flex items-center gap-2  transition w-full
                          ${isActive ? "text-white font-semibold" : "text-white/60 hover:text-white"}`
                      }
                    >
                      {item.icon && <div><Icon icon={item.icon} className="!w-[22px] !h-[22px] text-white" /></div>}
                      {/* {item.icon && <item.icon />} */}
                      <span className="text-[15px] text-white font-normal">{item.title}</span>
                    </NavLink>
                  </SidebarMenuButton>
                )
                }
              </CollapsibleTrigger>
              <CollapsibleContent>
                <SidebarMenuSub className="!gap-0">
                  {item.items?.map((subItem) => (
                    <SidebarMenuSubItem key={subItem.title}>
                      <SidebarMenuSubButton className="text-[#B6BABF] group/sub  hover:bg-transparent hover:text-white transition" asChild>
                        <NavLink
                          to={subItem.url}
                          className={({ isActive }) =>
                            `group/sub flex items-center !p-2 !h-auto gap-3 transition
                              ${isActive ? "text-white font-semibold" : "text-[#B6BABF] hover:text-white"}`
                          }
                        >
                          <div
                            className={`w-[8px] h-[2px] rounded-full transition
                                      ${"bg-[#B6BABF] group-hover/sub:bg-white"}
                                       `}
                          ></div>
                          <span>{subItem.title}</span>
                        </NavLink>
                        {/* <a href={subItem.url} className="gap-3">
                          <div className="w-[8px] h-[2px] rounded-full bg-white/60 group-hover/sub:bg-white"></div>
                          <span>{subItem.title}</span>
                        </a> */}
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  ))}
                </SidebarMenuSub>
              </CollapsibleContent>
            </SidebarMenuItem>
          </Collapsible>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  )
}
