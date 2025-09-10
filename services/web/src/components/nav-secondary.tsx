import * as React from "react"
import { type LucideIcon } from "lucide-react"

import {
    SidebarGroup,
    SidebarGroupContent,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    useSidebar,
} from "@/components/ui/sidebar"
import Image from "next/image"

export function NavSecondary({
    items,
    ...props
}: {
    items: {
        title: string
        url: string
        icon: LucideIcon,
        isActive?: boolean
    }[]
} & React.ComponentPropsWithoutRef<typeof SidebarGroup>) {
    const { open } = useSidebar()
    
    return (
        <SidebarGroup {...props}>
            <SidebarGroupContent>
                <Image src="/menu-image.png" alt="menu-image" width={100} height={41} className="w-full h-auto" />
                <SidebarMenu className="pt-6">
                    {items.map((item) => (
                        <SidebarMenuItem key={item.title}>
                            <SidebarMenuButton isActive={item.isActive} asChild size="default" tooltip={item.title} className={`${open ? "" : "justify-center"} cursor-pointer`}>
                                <a href={item.url}>
                                    <item.icon />
                                    {open && <span>{item.title}</span>}
                                </a>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    ))}
                </SidebarMenu>
            </SidebarGroupContent>
        </SidebarGroup>
    )
}
