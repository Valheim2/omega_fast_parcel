import Link from "next/link";

import { ContentLayout } from "@/components/admin-panel/content-layout";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from "@/components/ui/breadcrumb";
import { getI18n } from "@/locales/server";
import { SettingsTable } from "@/components/pages/shipments/table";

export default async function DashboardPage() {
  const t = await getI18n()

  return (
    <ContentLayout title={t('app.orders.shipments')} className="bg-[url(/bg-1.png)] bg-no-repeat bg-center bg-cover">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/">{t('app.home')}</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{t('app.orders.shipments')}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <SettingsTable />
    </ContentLayout>
  );
}
