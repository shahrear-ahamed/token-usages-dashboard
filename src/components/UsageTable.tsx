import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  type ColumnDef,
} from "@tanstack/react-table";
import React from "react";
import type { TokenUsage } from "../types/tokenUsage";

interface Props {
  data?: TokenUsage[];
}

export default function UsageTable({ data = [] }: Props) {
  const columns = React.useMemo<ColumnDef<TokenUsage>[]>(
    () => [
      { header: "Document ID", accessorKey: "documentId" },
      { header: "Service", accessorKey: "service" },
      { header: "Model", accessorKey: "model" },
      { header: "Prompt Tokens", accessorKey: "promptTokens" },
      { header: "Completion Tokens", accessorKey: "completionTokens" },
      { header: "Total Tokens", accessorKey: "totalTokens" },
      { header: "Created At", accessorKey: "createdAt" },
    ],
    []
  );

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="bg-white p-4 shadow rounded">
      <h3 className="text-lg font-semibold mb-4">All Token Usages</h3>
      <table className="min-w-full border">
        <thead>
          {table.getHeaderGroups().map((hg) => (
            <tr key={hg.id} className="border-b">
              {hg.headers.map((h) => (
                <th key={h.id} className="p-2 text-left">
                  {flexRender(h.column.columnDef.header, h.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id} className="border-b hover:bg-gray-50">
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id} className="p-2">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
