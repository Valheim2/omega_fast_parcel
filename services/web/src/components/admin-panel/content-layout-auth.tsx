"use client"

import Image from "next/image";
import { useI18n } from "@/locales/client";
import { LangToggle } from "@/components/lang-toggle";

interface ContentLayoutProps {
  className?: string;
  children: React.ReactNode;
}

export function ContentLayoutAuth({ children, className = "" }: ContentLayoutProps) {
  const t = useI18n()

  return (
    <div className={`p-4 ${className} block`}>
      <header className="w-full">
        <div className="flex h-8 md:h-14 items-center justify-between">

          <div className="flex flex-1 items-center justify-start">
            <Image src="/logo.png" alt={t("app.title")} width={138} height={22} className="w-50 h-auto" />
          </div>

          <div className="flex flex-1 items-center justify-end">
            <LangToggle />
          </div>
        </div>
      </header>

      {children}
    </div>
  );
}
