"use client"

import { ChevronRight } from "lucide-react"

import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
    SidebarGroup,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarMenuSub,
    useSidebar,
} from "@/components/ui/sidebar"
import Link from "next/link"
import { useIsMobile } from "@/hooks/use-mobile"
import { MenuItem } from "@/types"

export function NavMain({
    items,
}: {
    items: MenuItem[]
}) {
    const { open } = useSidebar()
    const isMobile = useIsMobile()

    return (
        <SidebarGroup className="overflow-auto group-data-[collapsible=icon]:overflow-hidden">
            {!isMobile && <SidebarMenu className="gap-0">
                {items.map((item) => (
                    <Collapsible
                        key={item.title}
                        asChild
                        defaultOpen={item.isActive}
                        className="group/collapsible"
                    >
                        <Link href={item.url}>
                            <SidebarMenuItem>
                                <CollapsibleTrigger asChild>
                                    <SidebarMenuButton isActive={item.isActive} className={`${open ? "" : "justify-center"} cursor-pointer`} tooltip={item.title} size="default">
                                        {item.icon && <item.icon />}
                                        {open && <span>{item.title}</span>}
                                    </SidebarMenuButton>
                                </CollapsibleTrigger>
                            </SidebarMenuItem>
                        </Link>
                    </Collapsible>
                ))}
            </SidebarMenu>}

            {isMobile && <SidebarMenu className="gap-0">
                {items.map((item, index) => (
                    <MenuTreeItem key={index} item={item} index={index} />
                ))}
            </SidebarMenu>}
        </SidebarGroup>
    )
}


export function MenuTreeItem({ item, index }: {
    item: MenuItem,
    index: number
}) {
    if (!item.items?.length) {
        return (
            <Link href={item.url}>
                <SidebarMenuButton isActive={item.isActive} tooltip={item.title} size="default">
                    {item.icon && <item.icon />}
                    <span>{item.title}</span>
                </SidebarMenuButton>
            </Link>
        )
    }

    return (
        <Collapsible
            key={item.title}
            asChild
            className="group/collapsible [&[data-state=open]>button>svg:last-child]:rotate-90"
            defaultOpen={item.isActive}
        >
            <SidebarMenuItem>
                <CollapsibleTrigger asChild>
                    <SidebarMenuButton isActive={item.isActive} tooltip={item.title} className="justify-between" size="default">
                        <div className="flex items-center gap-2">
                            {item.icon && <item.icon className="size-4" />}
                            <span>{item.title}</span>
                        </div>
                        {item.items && item.items.length > 0 && (
                            <ChevronRight className="transition-transform" />
                        )}
                    </SidebarMenuButton>
                </CollapsibleTrigger>
                <CollapsibleContent>
                    <SidebarMenuSub>
                        {item.items?.map((subItem, index) => (
                            <MenuTreeItem key={index} item={subItem} index={index} />
                        ))}
                    </SidebarMenuSub>
                </CollapsibleContent>
            </SidebarMenuItem>
        </Collapsible>
    )
}
