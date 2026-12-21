import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

export type TableColumn<Row> = {
  key: string;
  header: ReactNode;
  render: (row: Row) => ReactNode;
  align?: "start" | "end";
  emphasis?: boolean;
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

// A link inside an emphasised cell is the row's main link.
const emphasisClasses =
  "font-medium [&_a]:text-content [&_a]:underline [&_a]:decoration-border [&_a]:underline-offset-4 [&_a:hover]:decoration-content";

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
          <tr className="text-content-muted">
            {columns.map(({ key, header, align = "start" }) => (
              <th
                key={key}
                scope="col"
                className={cn("px-3 py-2 font-normal", alignClasses[align])}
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
                className="border-t border-border px-3 py-6 text-start text-content-muted"
              >
                {emptyMessage}
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr
                key={getRowKey(row)}
                className="h-11 border-t border-border hover:bg-surface-subtle"
              >
                {columns.map(({ key, render, align = "start", emphasis }) => (
                  <td
                    key={key}
                    className={cn(
                      "px-3",
                      alignClasses[align],
                      emphasis && emphasisClasses,
                    )}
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
