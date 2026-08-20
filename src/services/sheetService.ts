export interface SheetRow {
  label: string;
  value: string;
}

export interface MonthData {
  month: string;
  lastSynced: string;
  rows: SheetRow[];
}

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const EMPTY_ROWS: SheetRow[] = [
  { label: "Total Vehicle Expenses", value: "" },
  { label: "Expenses",               value: "" },
  { label: "Total wages",            value: "" },
  { label: "TOTAL COSTS",            value: "" },
];

const APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycby8QGa4SYXstIW5KB0koqFZiuaeQIG4_XM-sMbfSwE7K4JajRp5dBZ9rDZ86EivV4za/exec";

export async function fetchMonthData(month: string): Promise<MonthData> {
  try {
    const url = `${APPS_SCRIPT_URL}?month=${encodeURIComponent(month)}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();

    let rows: SheetRow[];
    if (Array.isArray(json)) {
      rows = json.map((item: { metric: string; value: number | string }) => ({
        label: item.metric,
        value: String(item.value),
      }));
    } else {
      rows = (json.rows ?? []) as SheetRow[];
    }

    if (rows.length > 0) {
      return { month, lastSynced: new Date().toISOString(), rows };
    }
  } catch {
    // live fetch failed — fall through to empty rows
  }

  return { month, lastSynced: new Date().toISOString(), rows: EMPTY_ROWS };
}

export { MONTHS };
