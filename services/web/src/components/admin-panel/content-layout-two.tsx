"use client"

import { ModeToggle } from "@/components/mode-toggle";
import { UserNav } from "@/components/admin-panel/user-nav";
import { SidebarTrigger, SidebarMenu } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";

import { Truck,  X, Store, Clock, Check } from "lucide-react";
import { MenuTreeItem } from "../nav-main";
import { useI18n } from "@/locales/client";
import { usePathname } from "next/navigation"

interface ContentLayoutProps {
  title: string;
  className?: string;
  children: React.ReactNode;
}

export function ContentLayoutTwo({ title, children, className = "" }: ContentLayoutProps) {
  const t = useI18n()
  const pathname = usePathname();

  const items = [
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
  ]

  return (
    <>
      <header className="sticky top-0 z-10 w-full bg-background/95 shadow backdrop-blur supports-[backdrop-filter]:bg-background/60 dark:shadow-secondary">
        <div className="mx-2 sm:mx-2 flex h-14 items-center justify-between transition-[width,height] ease-linear">
          <div className="flex flex-1 items-center gap-2 lg:space-x-0">
            <SidebarTrigger className="-ml-1" />
            <Separator
              orientation="vertical"
              className="hidden md:block data-[orientation=vertical]:h-6"
            />
            <h1 className="hidden md:block font-bold">{title}</h1>
          </div>

          <div className="flex flex-1 items-center space-x-2 justify-start md:hidden">
            <Image src="/logo.png" alt={t("app.title")} width={138} height={22} className="w-full h-auto" />
          </div>

          <div className="flex flex-1 items-center space-x-2 justify-end">
            <ModeToggle />
            <UserNav />
          </div>
        </div>
      </header>
      <div className={`relative flex`}>

        <div className={`hidden md:block w-55 p-2 bg-sidebar border-r h-[calc(100vh-56px)]`}>
          <SidebarMenu className="gap-0">
            {items.map((item, index) => (
              <MenuTreeItem key={index} item={item} index={index} />
            ))}
          </SidebarMenu>
        </div>

        <div className={`relative pt-2 pb-2 px-2 sm:px-2 flex-1 ${className} h-[calc(100vh-56px)]`}>
          {children}
        </div>
      </div>
    </>
  );
}
