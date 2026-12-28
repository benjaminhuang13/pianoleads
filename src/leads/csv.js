export const CSV_COLS = ['studio_name','teacher_name','phone','email','website','address','zip_code','status','territory','source','assigned_to','notes'];

// Quote every cell, double any quotes (RFC 4180), and stop spreadsheets running formulas
function cell(value) {
  let s = String(value ?? '');
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return `"${s.replaceAll('"', '""')}"`;
}

export function toCSV(leads) {
  const rows = leads.map((l) => CSV_COLS.map((c) => cell(l[c])).join(','));
  return [CSV_COLS.join(','), ...rows].join('\r\n');
}
