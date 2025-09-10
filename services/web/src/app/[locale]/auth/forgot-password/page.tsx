import { getI18n } from "@/locales/server";
import { ContentLayoutAuth } from "@/components/admin-panel/content-layout-auth";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";

export default async function ForgotPasswordPage() {
    const t = await getI18n()

    return (
        <ContentLayoutAuth>
            <div className="flex flex-col items-center justify-center gap-8 pt-10 md:pt-0">
                <h1 className="text-2xl font-bold">{t("app.auth.forgot-password.title")}</h1>

                <ForgotPasswordForm />
            </div>
        </ContentLayoutAuth>
    );
}
