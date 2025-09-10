"use client"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { useI18n } from "@/locales/client"
import Link from "next/link"
import * as z from "zod";
import AutoForm from "@/components/ui/auto-form"
import { useRouter } from "next/navigation"
import { TermsAndPrivacy } from "../terms-and-privacy"

const forgotPasswordSchema = z.object({
    email: z.string().optional(),
});

export function ForgotPasswordForm({
    className,
    ...props
}: React.ComponentProps<"div">) {
    const t = useI18n();
    const router = useRouter();

    return (
        <div className={cn("flex flex-col gap-6 w-full md:w-1/2 lg:w-1/3", className)} {...props}>
            <Card>
                <CardHeader className="text-center">
                    <CardTitle className="text-xl">{t("app.auth.forgot-password.sub-title")}</CardTitle>
                    <CardDescription>
                        {t("app.auth.forgot-password.description")}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <AutoForm formSchema={forgotPasswordSchema}
                        fieldConfig={
                            {
                                email: {
                                    inputProps: {
                                        placeholder: "m@example.com",
                                        autoComplete: "email"
                                    },
                                    label: t("app.auth.email")
                                }
                            }
                        }

                        onSubmit={(data, { setError }) => {
                            if (data.email) {
                                router.push("/auth/forgot-password/verify");
                            } else {
                                setError("email", { message: "Invalid email address" });
                            }
                        }}>

                        <Button type="submit" size="lg" className="w-full primary-background-color">
                            {t("app.auth.forgot-password.button")}
                        </Button>

                        <div className="hidden md:block text-center text-sm">
                            {t("app.auth.forgot-password.back-to-login")}&nbsp;
                            <Link href="/auth/login" className="font-medium underline-offset-4 hover:underline primary-color">
                                {t("app.auth.sign-in")}
                            </Link>
                        </div>
                    </AutoForm>
                </CardContent>
            </Card>

            <div className="md:hidden text-center text-sm">
                {t("app.auth.forgot-password.back-to-login")}&nbsp;
                <Link href="/auth/login" className="font-medium underline-offset-4 hover:underline primary-color">
                    {t("app.auth.sign-in")}
                </Link>
            </div>


            <TermsAndPrivacy />
        </div>
    )
}
