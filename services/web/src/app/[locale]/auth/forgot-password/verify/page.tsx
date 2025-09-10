import { getI18n } from "@/locales/server";
import { ContentLayoutAuth } from "@/components/admin-panel/content-layout-auth";
import { ForgotPasswordVerifyForm } from "@/components/auth/forgot-password-verify-form";

export default async function ForgotPasswordVerifyPage() {
    const t = await getI18n()

    return (
        <ContentLayoutAuth>
            <div className="flex flex-col items-center justify-center gap-8 pt-10 md:pt-0">
                <h1 className="text-2xl font-bold">{t("app.auth.forgot-password.title")}</h1>

                <ForgotPasswordVerifyForm />
            </div>
        </ContentLayoutAuth>
    );
}
