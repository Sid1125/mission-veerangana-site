import type { Registration } from "@/config/site";

export function toCSV(rows: Registration[]): string {
  const headers = [
    "id",
    "fullName",
    "email",
    "phone",
    "organization",
    "comments",
    "createdAt",
  ];
  const escape = (val: unknown) =>
    `"${String(val ?? "").replace(/"/g, '""')}"`;

  const lines = [headers.join(",")];
  for (const r of rows) {
    lines.push(
      [
        r.id,
        r.fullName,
        r.email,
        r.phone,
        r.organization ?? "",
        r.comments ?? "",
        r.createdAt,
      ]
        .map(escape)
        .join(",")
    );
  }
  return lines.join("\n");
}

export function downloadCSV(filename: string, csv: string) {
  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
