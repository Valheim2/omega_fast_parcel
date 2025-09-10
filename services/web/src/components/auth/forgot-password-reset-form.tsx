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
    newPassword: z.string().optional(),
    confirmPassword: z.string().optional(),
});

export function ForgotPasswordResetForm({
    className,
    ...props
}: React.ComponentProps<"div">) {
    const t = useI18n();
    const router = useRouter();
    const user: User;

    return (
        <div className={cn("flex flex-col gap-6 w-full md:w-1/2 lg:w-1/3", className)} {...props}>
            <Card>
                <CardHeader className="text-center">
                    <CardTitle className="text-xl">{t("app.auth.forgot-password.reset.title")}</CardTitle>
                    <CardDescription>
                        {t("app.auth.forgot-password.reset.description")}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <AutoForm formSchema={forgotPasswordSchema}
                        fieldConfig={
                            {
                                newPassword: {
                                    inputProps: {
                                        type: "password",
                                        placeholder: "********",
                                    },
                                    label: t("app.auth.new-password")
                                },
                                confirmPassword: {
                                    inputProps: {
                                        type: "password",
                                        placeholder: "********"
                                    },
                                    label: t("app.auth.confirm-password")
                                }
                            }
                        }

                        onSubmit={(data, { setError }) => {
                            if (!data.newPassword) {
                                setError("newPassword", { message: "Invalid password" });
                            } else if (!data.confirmPassword) {
                                setError("confirmPassword", { message: "Invalid password" });
                            } else if (data.newPassword !== data.confirmPassword) {
                                setError("confirmPassword", { message: "Passwords do not match" });
                            } else {
                                console.log(data);
                                router.push("/auth/login");
                            }
                        }}>

                        <Button type="submit" size="lg" className="w-full primary-background-color">
                            {t("app.auth.forgot-password.reset.button")}
                        </Button>
                    </AutoForm>
                </CardContent>
            </Card>

            <TermsAndPrivacy />
        </div>
    )
}
