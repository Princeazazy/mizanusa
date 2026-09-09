import { useEffect, useMemo, useState } from "react";
import { Download, Loader2, Plus, Save, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { updateSheet, type WorkspaceSheet } from "@/lib/workspace/api";

type Row = Record<string, unknown>;

const asText = (value: unknown) => {
  if (value === null || value === undefined) return "";
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
};

/** Numbers stay numbers so totals and Excel exports behave; everything else is text. */
const coerce = (raw: string): unknown => {
  const trimmed = raw.trim();
  if (trimmed === "") return "";
  const negative = /^\(.*\)$/.test(trimmed);
  const cleaned = trimmed.replace(/^\((.*)\)$/, "$1").replace(/[$,\s]/g, "");
  if (/^-?\d*\.?\d+$/.test(cleaned)) {
    const n = Number(cleaned);
    return negative ? -n : n;
  }
  return raw;
};

const isNumericColumn = (rows: Row[], column: string) => {
  const values = rows.map((r) => r[column]).filter((v) => v !== "" && v !== null && v !== undefined);
  return values.length > 0 && values.every((v) => typeof v === "number");
};

interface Props {
  sheet: WorkspaceSheet;
  onSaved: () => void;
}

/** Spreadsheet-style editor: every cell is editable, rows and columns can be added or removed. */
export const SheetEditor = ({ sheet, onSaved }: Props) => {
  const [name, setName] = useState(sheet.name);
  const [period, setPeriod] = useState(sheet.period ?? "");
  const [columns, setColumns] = useState<string[]>(sheet.data?.columns ?? []);
  const [rows, setRows] = useState<Row[]>((sheet.data?.rows ?? []) as Row[]);
  const [notes, setNotes] = useState(sheet.data?.notes ?? "");
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setName(sheet.name);
    setPeriod(sheet.period ?? "");
    setColumns(sheet.data?.columns ?? []);
    setRows((sheet.data?.rows ?? []) as Row[]);
    setNotes(sheet.data?.notes ?? "");
    setDirty(false);
  }, [sheet.id, sheet.name, sheet.period, sheet.data]);

  const totals = useMemo(() => {
    const map: Record<string, number> = {};
    for (const c of columns) {
      if (!isNumericColumn(rows, c)) continue;
      map[c] = rows.reduce((sum, r) => sum + (typeof r[c] === "number" ? (r[c] as number) : 0), 0);
    }
    return map;
  }, [columns, rows]);

  const touch = () => setDirty(true);

  const setCell = (rowIndex: number, column: string, raw: string) => {
    setRows((prev) => prev.map((r, i) => (i === rowIndex ? { ...r, [column]: coerce(raw) } : r)));
    touch();
  };

  const renameColumn = (index: number, next: string) => {
    const previous = columns[index];
    if (!next.trim() || next === previous) return;
    setColumns((prev) => prev.map((c, i) => (i === index ? next : c)));
    setRows((prev) =>
      prev.map((r) => {
        const { [previous]: value, ...rest } = r;
        return { ...rest, [next]: value };
      }),
    );
    touch();
  };

  const addColumn = () => {
    let label = "New column";
    let n = 2;
    while (columns.includes(label)) label = `New column ${n++}`;
    setColumns((prev) => [...prev, label]);
    touch();
  };

  const removeColumn = (column: string) => {
    setColumns((prev) => prev.filter((c) => c !== column));
    setRows((prev) =>
      prev.map((r) => {
        const { [column]: _drop, ...rest } = r;
        return rest;
      }),
    );
    touch();
  };

  const addRow = () => {
    setRows((prev) => [...prev, Object.fromEntries(columns.map((c) => [c, ""]))]);
    touch();
  };

  const removeRow = (index: number) => {
    setRows((prev) => prev.filter((_, i) => i !== index));
    touch();
  };

  const save = async () => {
    if (!name.trim()) {
      toast.error("Give the sheet a name before saving.");
      return;
    }
    setSaving(true);
    try {
      await updateSheet(sheet.id, {
        name: name.trim(),
        period: period.trim() || null,
        data: { columns, rows, notes: notes.trim() || null },
      });
      setDirty(false);
      toast.success("Changes saved");
      onSaved();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not save the changes");
    } finally {
      setSaving(false);
    }
  };

  const downloadExcel = async () => {
    const XLSX = await import("xlsx");
    const sheetRows = rows.map((r) => Object.fromEntries(columns.map((c) => [c, r[c] ?? ""])));
    const ws = XLSX.utils.json_to_sheet(sheetRows, { header: columns });
    ws["!cols"] = columns.map((c) => ({ wch: Math.min(38, Math.max(12, c.length + 4)) }));
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, (name || "Sheet").slice(0, 28).replace(/[\\/*?:[\]]/g, " "));
    XLSX.writeFile(wb, `${(name || "sheet").replace(/[^\w\-. ]+/g, "_")}.xlsx`);
  };

  return (
    <div className="space-y-3">
      <div className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_150px]">
        <Input
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            touch();
          }}
          aria-label="Sheet name"
          className="h-8 text-[12.5px]"
        />
        <Input
          value={period}
          onChange={(e) => {
            setPeriod(e.target.value);
            touch();
          }}
          placeholder="Period, e.g. Q1 2026"
          aria-label="Period"
          className="h-8 text-[12.5px]"
        />
      </div>

      <div className="max-h-[420px] overflow-auto rounded-lg border border-white/10">
        <table className="w-full border-collapse text-[11.5px]">
          <thead>
            <tr>
              <th className="sticky top-0 z-10 bg-background/95 px-1 py-1 text-left text-[10px] text-muted-foreground">#</th>
              {columns.map((c, ci) => (
                <th key={c} className="sticky top-0 z-10 bg-background/95 px-1 py-1 text-left">
                  <div className="flex items-center gap-1">
                    <input
                      value={c}
                      onChange={(e) => renameColumn(ci, e.target.value)}
                      aria-label={`Column ${ci + 1} name`}
                      className="w-full min-w-[90px] rounded bg-transparent px-1 py-0.5 text-[10.5px] font-semibold uppercase tracking-wide text-muted-foreground outline-none focus:bg-white/[0.06]"
                    />
                    <button
                      type="button"
                      aria-label={`Delete column ${c}`}
                      onClick={() => removeColumn(c)}
                      className="text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </div>
                </th>
              ))}
              <th className="sticky top-0 z-10 bg-background/95 px-1 py-1" />
            </tr>
          </thead>
          <tbody>
            {rows.map((row, ri) => (
              <tr key={ri} className="border-t border-white/5">
                <td className="px-1 py-0.5 text-[10px] text-muted-foreground">{ri + 1}</td>
                {columns.map((c) => (
                  <td key={c} className="px-0.5 py-0.5">
                    <input
                      value={asText(row[c])}
                      onChange={(e) => setCell(ri, c, e.target.value)}
                      aria-label={`${c} row ${ri + 1}`}
                      className={`w-full min-w-[90px] rounded bg-transparent px-1 py-1 outline-none focus:bg-white/[0.07] ${
                        typeof row[c] === "number" ? "text-right tabular-nums" : ""
                      }`}
                    />
                  </td>
                ))}
                <td className="px-1 py-0.5">
                  <button
                    type="button"
                    aria-label={`Delete row ${ri + 1}`}
                    onClick={() => removeRow(ri)}
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="h-3 w-3" aria-hidden="true" />
                  </button>
                </td>
              </tr>
            ))}
            {Object.keys(totals).length > 0 && (
              <tr className="border-t border-white/20 font-semibold">
                <td className="px-1 py-1 text-[10px] text-muted-foreground">Σ</td>
                {columns.map((c) => (
                  <td key={c} className="px-2 py-1 text-right tabular-nums">
                    {c in totals ? totals[c].toLocaleString("en-US", { maximumFractionDigits: 2 }) : ""}
                  </td>
                ))}
                <td />
              </tr>
            )}
          </tbody>
        </table>
        {rows.length === 0 && (
          <p className="px-3 py-4 text-center text-[12px] text-muted-foreground">
            No rows yet — add one, or ask the assistant in the chat to parse the statement.
          </p>
        )}
      </div>

      <Textarea
        value={notes}
        onChange={(e) => {
          setNotes(e.target.value);
          touch();
        }}
        rows={2}
        placeholder="Notes for this sheet (optional)"
        className="text-[12px]"
      />

      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" variant="outline" className="h-8 text-[12px]" onClick={addRow}>
          <Plus className="mr-1 h-3.5 w-3.5" aria-hidden="true" /> Row
        </Button>
        <Button size="sm" variant="outline" className="h-8 text-[12px]" onClick={addColumn}>
          <Plus className="mr-1 h-3.5 w-3.5" aria-hidden="true" /> Column
        </Button>
        <Button size="sm" variant="outline" className="h-8 text-[12px]" onClick={() => void downloadExcel()}>
          <Download className="mr-1 h-3.5 w-3.5" aria-hidden="true" /> Excel
        </Button>
        <Button size="sm" className="ml-auto h-8 text-[12px]" disabled={!dirty || saving} onClick={() => void save()}>
          {saving ? (
            <Loader2 className="mr-1 h-3.5 w-3.5 animate-spin" aria-hidden="true" />
          ) : (
            <Save className="mr-1 h-3.5 w-3.5" aria-hidden="true" />
          )}
          {dirty ? "Save changes" : "Saved"}
        </Button>
      </div>
    </div>
  );
};
