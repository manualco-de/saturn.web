import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

export type TableColumn<Row> = {
  key: string;
  header: ReactNode;
  render: (row: Row) => ReactNode;
  align?: "start" | "end";
};

export type TableProps<Row> = {
  columns: TableColumn<Row>[];
  rows: Row[];
  getRowKey: (row: Row) => string;
  emptyMessage: string;
  caption?: string;
  className?: string;
};

const alignClasses = { start: "text-start", end: "text-end" };

export function Table<Row>({
  columns,
  rows,
  getRowKey,
  emptyMessage,
  caption,
  className,
}: TableProps<Row>) {
  return (
    <div className={cn("overflow-x-auto", className)}>
      <table className="w-full border-collapse text-sm text-content">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr className="bg-surface-subtle text-xs uppercase text-content-muted">
            {columns.map(({ key, header, align = "start" }) => (
              <th
                key={key}
                scope="col"
                className={cn("px-3 py-2 font-medium", alignClasses[align])}
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="px-3 py-6 text-center text-content-muted"
              >
                {emptyMessage}
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr
                key={getRowKey(row)}
                className="border-b border-border hover:bg-surface-subtle"
              >
                {columns.map(({ key, render, align = "start" }) => (
                  <td
                    key={key}
                    className={cn("px-3 py-3", alignClasses[align])}
                  >
                    {render(row)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
