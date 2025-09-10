"use client"

import * as React from "react"
import Link from "next/link"
import { useI18n } from "@/locales/client"

export function TermsAndPrivacy() {
    const t = useI18n()

    return (
        <div className="text-muted-foreground *:[a]:hover:text-primary text-center text-xs text-balance *:[a]:underline *:[a]:underline-offset-4">
            {t("app.auth.by-clicking-continue")}&nbsp;
            <Link href="/terms-of-service" className="underline-offset-4 hover:underline primary-color">{t("app.auth.terms-of-service")}</Link>&nbsp;
            {t("app.auth.and")}&nbsp;
            <Link href="/privacy-policy" className="underline-offset-4 hover:underline primary-color">{t("app.auth.privacy-policy")}</Link>.
        </div>
    )
}
