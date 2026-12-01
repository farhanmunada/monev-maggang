export const MONTH_NAMES = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

export const SHORT_DAY_NAMES = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];

export function getCurrentTimeStr() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${pad(now.getHours())}:${pad(now.getMinutes())}`;
}

/**
 * Parse a YYYY-MM-DD string in local time to avoid UTC midnight day-shift bugs.
 */
export function parseLocalYMD(dateString) {
  if (typeof dateString !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
    return new Date();
  }
  const [year, month, day] = dateString.split("-").map(Number);
  return new Date(year, month - 1, day);
}

// Format date to local YYYY-MM-DD
export function formatYMD(date = new Date()) {
  const d = date instanceof Date ? date : parseLocalYMD(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export const getLocalDateString = formatYMD;

// Format date string to Indonesian long date
export function formatIndonesianDate(dateString) {
  if (!dateString) return "-";
  const dateObj = parseLocalYMD(dateString);
  return dateObj.toLocaleDateString("id-ID", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/**
 * Build Monday-first month grid cells for a given year and 0-indexed month.
 */
export function buildCalendarMonthGrid(year, month) {
  const firstDay = new Date(year, month, 1);
  const totalDays = new Date(year, month + 1, 0).getDate();
  const startOffset = (firstDay.getDay() + 6) % 7;

  const cells = [];
  for (let i = 0; i < startOffset; i++) {
    cells.push({ isBlank: true, key: `empty-${i}` });
  }

  const pad = (n) => String(n).padStart(2, "0");
  for (let d = 1; d <= totalDays; d++) {
    const dateStr = `${year}-${pad(month + 1)}-${pad(d)}`;
    cells.push({
      isBlank: false,
      key: dateStr,
      day: d,
      dateStr,
    });
  }

  return cells;
}

/**
 * Filter daily log entries by single day, 7-day rolling week, or 21st-to-20th payroll period.
 */
export function filterLogsByRange(logs, selectedDate, rangeMode) {
  if (!logs.length) return { targetLogs: [], rangeLabel: "" };

  if (rangeMode === "single") {
    const single = logs.filter((l) => l.date === selectedDate);
    return { targetLogs: single, rangeLabel: formatIndonesianDate(selectedDate) };
  }

  if (rangeMode === "weekly") {
    const baseDate = parseLocalYMD(selectedDate);
    const sevenDaysAgo = new Date(baseDate);
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);
    const startStr = formatYMD(sevenDaysAgo);
    const filtered = logs.filter((l) => l.date >= startStr && l.date <= selectedDate);
    return {
      targetLogs: filtered,
      rangeLabel: `Pekan: ${startStr} s/d ${selectedDate} (${filtered.length} hari)`,
    };
  }

  if (rangeMode === "period") {
    const [y, m, d] = selectedDate.split("-").map(Number);
    const targetMonth = d <= 20 ? m : m + 1;
    const targetYear = targetMonth > 12 ? y + 1 : y;
    const normMonth = targetMonth > 12 ? 1 : targetMonth;
    const prevMonth = normMonth === 1 ? 12 : normMonth - 1;
    const prevYear = normMonth === 1 ? targetYear - 1 : targetYear;

    const pad = (n) => String(n).padStart(2, "0");
    const periodStart = `${prevYear}-${pad(prevMonth)}-21`;
    const periodEnd = `${targetYear}-${pad(normMonth)}-20`;

    const filtered = logs.filter((l) => l.date >= periodStart && l.date <= periodEnd);
    return {
      targetLogs: filtered,
      rangeLabel: `Siklus: 21/${pad(prevMonth)} s/d 20/${pad(normMonth)} (${filtered.length} hari)`,
    };
  }

  return { targetLogs: [], rangeLabel: "" };
}
