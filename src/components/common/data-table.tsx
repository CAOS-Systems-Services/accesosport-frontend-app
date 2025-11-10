import { Card, CardContent } from "@/components/ui/card"
import { Table, TableBody, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import type { ReactNode } from "react"

interface Column {
  header: string
  className?: string
}

interface DataTableProps<T> {
  columns: Column[]
  data: T[]
  renderRow: (item: T) => ReactNode
  keyExtractor: (item: T) => string
}

export function DataTable<T>({ columns, data, renderRow, keyExtractor }: DataTableProps<T>) {
  return (
    <Card>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              {columns.map((column, index) => (
                <TableHead key={index} className={column.className}>
                  {column.header}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((item) => (
              <TableRow key={keyExtractor(item)}>{renderRow(item)}</TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
