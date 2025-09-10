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
    code: z.string().optional(),
});

export function ForgotPasswordVerifyForm({
    className,
    ...props
}: React.ComponentProps<"div">) {
    const t = useI18n();
    const router = useRouter();

    return (
        <div className={cn("flex flex-col gap-6 w-full md:w-1/2 lg:w-1/3", className)} {...props}>
            <Card>
                <CardHeader className="text-center">
                    <CardTitle className="text-xl">{t("app.auth.forgot-password.verify.title")}</CardTitle>
                    <CardDescription>
                        {t("app.auth.forgot-password.verify.description", { email: "m@example.com" })}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <AutoForm formSchema={forgotPasswordSchema}
                        fieldConfig={
                            {
                                code: {
                                    fieldType: "opt",
                                    inputProps: {
                                        showLabel: false
                                    },
                                    description: (<span className="flex items-center">
                                        <Button variant="link" className="mr-auto text-sm underline-offset-4 hover:underline primary-color p-0 cursor-pointer">
                                            {t("app.auth.forgot-password.verify.resend")}
                                        </Button>
                                    </span>)
                                }
                            }
                        }

                        onSubmit={(data, { setError }) => {
                            if (data.code) {
                                router.push("/auth/forgot-password/reset");
                            } else {
                                setError("code", { message: "Your one-time code must be 6 characters" });
                            }
                        }}>

                        <Button type="submit" size="lg" className="w-full primary-background-color">
                            {t("app.auth.forgot-password.verify.button")}
                        </Button>

                    </AutoForm>
                </CardContent>
            </Card>


            <TermsAndPrivacy />
        </div>
    )
}
