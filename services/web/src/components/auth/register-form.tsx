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
import Image from "next/image"
import Link from "next/link"
import * as z from "zod";
import AutoForm from "@/components/ui/auto-form"
import { TermsAndPrivacy } from "../terms-and-privacy"
import { useRouter } from "next/navigation"

const registerSchema = z.object({
    email: z.string().optional(),
    firstName: z.string().optional(),
    lastName: z.string().optional(),
    phone: z.string().optional(),
    password: z.string().optional(),
});

export function RegisterForm({
    className,
    ...props
}: React.ComponentProps<"div">) {
    const t = useI18n();
    const router = useRouter();

    return (
        <div className={cn("flex flex-col gap-6 w-full md:w-1/2 lg:w-1/3", className)} {...props}>
            <Card>
                <CardHeader className="text-center">
                    <CardTitle className="text-xl">{t("app.auth.create-an-account.title")}</CardTitle>
                    <CardDescription>
                        {t("app.auth.create-an-account.description", { title: t("app.title") })}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <AutoForm formSchema={registerSchema}
                        fieldConfig={
                            {
                                email: {
                                    inputProps: {
                                        placeholder: "m@example.com",
                                    },
                                    label: t("app.auth.email")
                                },
                                firstName: {
                                    inputProps: {
                                        type: "text",
                                        placeholder: "John",
                                    },
                                    label: t("app.auth.first-name")
                                },
                                lastName: {
                                    inputProps: {
                                        type: "text",
                                        placeholder: "Doe",
                                    },
                                    label: t("app.auth.last-name")
                                },
                                phone: {
                                    inputProps: {
                                        placeholder: "+1234567890",
                                    },
                                    label: t("app.auth.phone"),
                                    fieldType: "phone"
                                },
                                password: {
                                    inputProps: {
                                        type: "password",
                                        placeholder: "••••••••",
                                    },
                                    label: t("app.auth.password"),
                                }
                            }
                        }

                        onSubmit={(data, { setError }) => {
                            if (!data.email) {
                                setError("email", { message: "Invalid email address" });
                            }
                            if (!data.password) {
                                setError("password", { message: "Password must be at least 8 characters long" });
                            }
                            if (data.email && data.password) {
                                console.log(data);
                                router.push("/auth/login");
                            }
                        }}>

                        <Button type="submit" size="lg" className="w-full primary-background-color">
                            {t("app.auth.login")}
                        </Button>

                        <div className="hidden md:block after:border-border relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t">
                            <span className="bg-card text-muted-foreground relative z-10 px-2">
                                {t("app.auth.sign-in-with")}
                            </span>
                        </div>

                        <div className="hidden md:grid grid-cols-3 gap-4">
                            <Button variant="outline" size="lg" type="button" className="w-full cursor-pointer">
                                <Image src="/google.svg" alt="Google" width={24} height={24} className="w-8 h-auto" />
                                <span className="sr-only">{t("app.auth.login-with-google")}</span>
                            </Button>
                            <Button variant="outline" size="lg" type="button" className="w-full cursor-pointer">
                                <Image src="/meta.svg" alt="Meta" width={24} height={24} className="w-8 h-auto" />
                                <span className="sr-only">{t("app.auth.login-with-meta")}</span>
                            </Button>
                            <Button variant="outline" size="lg" type="button" className="w-full cursor-pointer">
                                <Image src="/apple.svg" alt="Apple" width={24} height={24} className="w-8 h-auto" />
                                <span className="sr-only">{t("app.auth.login-with-apple")}</span>
                            </Button>
                        </div>

                        <div className="hidden md:block text-center text-sm">
                            {t("app.auth.forgot-password.back-to-login")}&nbsp;
                            <Link href="/auth/login" className="font-medium underline-offset-4 hover:underline primary-color">
                                {t("app.auth.sign-in")}
                            </Link>
                        </div>
                    </AutoForm>
                </CardContent>
            </Card>

            <div className="md:hidden after:border-border relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t">
                <span className="bg-(--background) text-muted-foreground relative z-10 px-2">
                    {t("app.auth.sign-in-with")}
                </span>
            </div>

            <div className="md:hidden grid grid-cols-3 gap-4">
                <Button variant="outline" size="lg" type="button" className="w-full cursor-pointer">
                    <Image src="/google.svg" alt="Google" width={24} height={24} className="w-8 h-auto" />
                    <span className="sr-only">{t("app.auth.login-with-google")}</span>
                </Button>
                <Button variant="outline" size="lg" type="button" className="w-full cursor-pointer">
                    <Image src="/meta.svg" alt="Meta" width={24} height={24} className="w-8 h-auto" />
                    <span className="sr-only">{t("app.auth.login-with-meta")}</span>
                </Button>
                <Button variant="outline" size="lg" type="button" className="w-full cursor-pointer">
                    <Image src="/apple.svg" alt="Apple" width={24} height={24} className="w-8 h-auto" />
                    <span className="sr-only">{t("app.auth.login-with-apple")}</span>
                </Button>
            </div>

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
