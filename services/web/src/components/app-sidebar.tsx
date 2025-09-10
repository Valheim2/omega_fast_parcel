"use client"

import * as React from "react"
import {
    Check,
    Clock,
    CodeXml,
    LayoutGrid,
    LayoutList,
    MapIcon,
    Settings,
    Store,
    Truck,
    X,
} from "lucide-react"
import { NavMain } from "@/components/nav-main"
import { NavUser } from "@/components/nav-user"
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarRail,
    useSidebar,
} from "@/components/ui/sidebar"
import { NavSecondary } from "./nav-secondary"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { useI18n } from "@/locales/client"

function getData(pathname: string) {
    const t = useI18n()
    return {
        user: {
            name: "shadcn",
            email: "m@example.com",
            avatar: "/avatars/shadcn.jpg",
        },
        navMain: [
            {
                title: t("app.dashboard"),
                url: "/dashboard",
                icon: LayoutGrid,
                isActive: pathname.includes("/dashboard"),
                items: [],
            },
            {
                title: t("app.orders"),
                url: "/orders",
                icon: LayoutList,
                isActive: pathname.includes("/orders"),
                items: [
                    {
                        title: t("app.orders.pending"),
                        url: "/orders/pending",
                        icon: Clock,
                        isActive: pathname.includes("/orders/pending"),
                        items: [
                            {
                                title: `WooCommerce (${10})`,
                                url: "/orders/pending/woocommerce",
                                icon: Store,
                                isActive: pathname.includes("/orders/pending/woocommerce"),
                            },
                            {
                                title: `Shopify (${5})`,
                                url: "/orders/pending/shopify",
                                icon: Store,
                                isActive: pathname.includes("/orders/pending/shopify"),
                            },
                        ],
                    },
                    {
                        title: t("app.orders.in-delivery"),
                        url: "/orders/pending-shipment",
                        icon: Clock,
                        isActive: pathname.includes("/orders/pending-shipment"),
                    },
                    {
                        title: t("app.orders.shipped"),
                        url: "/orders/shipped",
                        icon: Truck,
                        isActive: pathname.includes("/orders/shipped"),
                        items: [
                            {
                                title: `WooCommerce (${10})`,
                                url: "/orders/shipped/woocommerce",
                                icon: Store,
                                isActive: pathname.includes("/orders/shipped/woocommerce"),
                            },
                        ],
                    },
                    {
                        title: t("app.orders.delivered"),
                        url: "/orders/delivered",
                        icon: Check,
                        isActive: pathname.includes("/orders/delivered"),
                        items: [
                            {
                                title: `Shopify (${5})`,
                                url: "/orders/delivered/shopify",
                                icon: Store,
                                isActive: pathname.includes("/orders/delivered/shopify"),
                            },
                        ],
                    },
                    {
                        title: t("app.orders.cancelled"),
                        url: "/orders/cancelled",
                        icon: X,
                        isActive: pathname.includes("/orders/cancelled"),
                        items: [
                            {
                                title: `WooCommerce (${10})`,
                                url: "/orders/cancelled/woocommerce",
                                icon: Store,
                                isActive: pathname.includes("/orders/cancelled/woocommerce"),
                            },
                        ],
                    },
                ],
            },
            {
                title: t("app.orders.shipments"),
                url: "/shipments",
                icon: Truck,
                isActive: pathname.includes("/shipments"),
                items: [],
            },
            {
                title: t("app.orders.tracking"),
                url: "/tracking",
                icon: MapIcon,
                isActive: pathname.includes("/tracking"),
                items: [],
            },
            {
                title: t("app.integrations"),
                url: "/integrations",
                icon: CodeXml,
                items: [
                    {
                        title: t("app.integrations.stores"),
                        url: "/integrations/stores",
                        icon: Store,
                        isActive: pathname.includes("/integrations/stores"),
                    },
                    {
                        title: t("app.integrations.carriers"),
                        url: "/integrations/carriers",
                        icon: Truck,
                        isActive: pathname.includes("/integrations/carriers"),
                    },
                ],
            },
        ],
        navSecondary: [
            {
                title: t("app.settings"),
                url: "/settings",
                icon: Settings,
                isActive: pathname === "/settings",
            },
        ],
    }
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
    const { open } = useSidebar()
    const pathname = usePathname();
    const t = useI18n()
    const data = getData(pathname)

    return (
        <Sidebar collapsible="icon" {...props}>
            <SidebarHeader className={`${open ? "p-4" : "p-2"}`}>
                {open && <Image src="/logo.png" alt={t("app.title")} width={147} height={24} className="w-full h-auto" />}
                {!open && <Image src="/logo-icon.png" alt={t("app.title")} width={26} height={26} className="hidden md:block w-full h-auto" />}
            </SidebarHeader>
            <SidebarContent>
                <NavMain items={data.navMain} />
                <NavSecondary items={data.navSecondary} className="mt-auto" />
            </SidebarContent>
            <SidebarFooter>
                <NavUser user={data.user} />
            </SidebarFooter>
            <SidebarRail />
        </Sidebar>
    )
}
