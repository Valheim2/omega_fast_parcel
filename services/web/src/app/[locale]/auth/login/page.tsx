import { getI18n } from "@/locales/server";
import { ContentLayoutAuth } from "@/components/admin-panel/content-layout-auth";
import { LoginForm } from "@/components/auth/login-form";

export default async function LoginPage() {
    const t = await getI18n()

    return (
        <ContentLayoutAuth>
            <div className="flex flex-col items-center justify-center gap-8 pt-10 md:pt-0">
                <h1 className="text-2xl font-bold">{t("app.auth.login")}</h1>

                <LoginForm />
            </div>
        </ContentLayoutAuth>
    );
}
