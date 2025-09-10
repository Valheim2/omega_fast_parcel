import { getI18n } from "@/locales/server";
import { ContentLayoutAuth } from "@/components/admin-panel/content-layout-auth";
import { RegisterForm } from "@/components/auth/register-form";

export default async function RegisterPage() {
    const t = await getI18n()

    return (
        <ContentLayoutAuth>
            <div className="flex flex-col items-center justify-center gap-8 pt-10 md:pt-0">
                <h1 className="text-2xl font-bold">{t("app.auth.create-an-account")}</h1>

                <RegisterForm />
            </div>
        </ContentLayoutAuth>
    );
}
