"use client"
"use memo"

import * as React from "react"
import { User, type DataTableFilterField } from "@/types"

import { useDataTable } from "@/hooks/use-data-table"
import { DataTableAdvancedToolbar } from "@/components/data-table/advanced/data-table-advanced-toolbar"
import { DataTable } from "@/components/data-table/data-table"

import { getColumns } from "./table-columns"
import { TableToolbarActions } from "./table-toolbar-actions"
import { useRouter, useSearchParams } from "next/navigation"

export function SettingsTable() {

    const user = null;
    const route = useRouter();
    const [data, setData] = React.useState<User[]>([]);
    const [pageCount, setPageCount] = React.useState<number>(0);
    const searchParams = useSearchParams()

    // Memoize the columns so they don't re-render on every render
    const columns = React.useMemo(() => getColumns({ user: user! }), [])

    /**
     * This component can render either a faceted filter or a search filter based on the `options` prop.
     *
     * @prop options - An array of objects, each representing a filter option. If provided, a faceted filter is rendered. If not, a search filter is rendered.
     *
     * Each `option` object has the following properties:
     * @prop {string} label - The label for the filter option.
     * @prop {string} value - The value for the filter option.
     * @prop {React.ReactNode} [icon] - An optional icon to display next to the label.
     * @prop {boolean} [withCount] - An optional boolean to display the count of the filter option.
     */
    const filterFields: DataTableFilterField<User>[] = [
        {
            label: "Nom",
            value: "firstName",
        },
        {
            label: "Date",
            value: "created_at",
        }
    ]

    const { table } = useDataTable({
        data,
        columns,
        pageCount,
        /* optional props */
        filterFields,
        enableAdvancedFilter: true,
        initialState: {
            sorting: [{ id: "created_at", desc: true }],
            columnPinning: { right: ["actions"] },
        },
        // For remembering the previous row selection on page change
        getRowId: (originalRow, index) => `${originalRow.id}-${index}`,
        /* */
    })

    React.useEffect(() => {
    }, [searchParams]);

    return (
        <DataTable
            table={table}
        >
            <DataTableAdvancedToolbar table={table} filterFields={filterFields}>
                <TableToolbarActions table={table} />
            </DataTableAdvancedToolbar>
        </DataTable>
    )
}