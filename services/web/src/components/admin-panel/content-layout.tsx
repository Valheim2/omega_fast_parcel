"use client"

import { ModeToggle } from "@/components/mode-toggle";
import { UserNav } from "@/components/admin-panel/user-nav";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import { useI18n } from "@/locales/client";

interface ContentLayoutProps {
  title: string;
  className?: string;
  children: React.ReactNode;
}

export function ContentLayout({ title, children, className = "" }: ContentLayoutProps) {
  const t = useI18n()

  return (
    <>
      <header className="sticky top-0 z-10 w-full bg-background/95 shadow backdrop-blur supports-[backdrop-filter]:bg-background/60 dark:shadow-secondary">
        <div className="mx-2 sm:mx-2 flex h-14 items-center justify-between transition-[width,height] ease-linear">
          <div className="flex flex-1 items-center gap-1 lg:space-x-0">
            <SidebarTrigger className="-ml-1" />
            <Separator
              orientation="vertical"
              className="hidden md:block mr-2 data-[orientation=vertical]:h-6"
            />
            <h1 className="hidden md:block font-bold">{title}</h1>
          </div>

          <div className="flex flex-1 items-center space-x-2 justify-center md:hidden">
            <Image src="/logo.png" alt={t("app.title")} width={138} height={22} className="w-full h-auto" />
          </div>

          <div className="flex flex-1 items-center space-x-2 justify-end">
            <ModeToggle />
            <UserNav />
          </div>
        </div>
      </header>
      <div className={`pt-4 pb-4 px-2 sm:px-4 ${className} h-[calc(100vh-56px)]`}>{children}</div>
    </>
  );
}
