"use client";

import * as React from "react";
import Image from "next/image"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ChevronDown } from "lucide-react"
import { useScopedI18n, useChangeLocale, useCurrentLocale } from "@/locales/client";

export function LangToggle() {
  const t = useScopedI18n("app.settings.general")
  const changeLocale = useChangeLocale()
  const locale = useCurrentLocale()

  const languages: { code: string, name: string, flag: string }[] = [
    { code: "fr", name: t("language.fr"), flag: "/flags/fr.svg" },
    { code: "en", name: t("language.en"), flag: "/flags/en.svg" },
  ]

  const selected = languages.find(lang => lang.code === locale)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        {selected && (
          <Button variant="link" className="flex items-center gap-2 focus-visible:border-0 focus-visible:ring-transparent! p-2 has-[>svg]:px-2 pr-0!">
            <Image
              src={selected.flag}
              alt={selected.name}
              width={20}
              height={20}
              className="rounded-full"
            />
            <ChevronDown size={16} />
          </Button>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        {languages.map((lang) => (
          <DropdownMenuItem
            key={lang.code}
            onClick={() => changeLocale(lang.code as "fr" | "en")}
            className="flex items-center gap-2"
          >
            <Image
              src={lang.flag}
              alt={lang.name}
              width={20}
              height={20}
              className="rounded-full"
            />
            {lang.name}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
