export function dateInputValue(primary?: string | Date | null, legacy?: string | null) {
  for (const value of [primary, legacy]) {
    if (!value) continue;
    if (typeof value === "string") {
      const monthYear = value.match(/\b(January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)\w*\s+((?:19|20)\d{2})\b/i);
      if (monthYear) {
        const month = new Date(`${monthYear[1]} 1, 2000 UTC`).getUTCMonth() + 1;
        return `${monthYear[2]}-${String(month).padStart(2, "0")}-01`;
      }
    }
    const parsed = new Date(value);
    if (Number.isFinite(parsed.getTime())) return parsed.toISOString().slice(0, 10);
    const year = String(value).match(/\b(?:19|20)\d{2}\b/)?.[0];
    if (year) return `${year}-01-01`;
  }
  return "";
}

function legacyRangeInputValues(legacy?: string | null) {
  if (!legacy) return { startDate: "", endDate: "" };

  const range = legacy.match(/^\s*(.+?)\s+(?:-|–|—|to)\s+(.+?)\s*$/i)
    ?? legacy.match(/^\s*((?:19|20)\d{2})\s*[-–—]\s*((?:19|20)\d{2})\s*$/);
  const start = range ? range[1] : legacy;
  const end = range && !/^(present|current|ongoing)$/i.test(range[2]) ? range[2] : "";

  return {
    startDate: dateInputValue(undefined, start),
    endDate: dateInputValue(undefined, end),
  };
}

export function dateInputRange(
  startDate?: string | Date | null,
  endDate?: string | Date | null,
  legacy?: string | null
) {
  const legacyValues = legacyRangeInputValues(legacy);
  return {
    startDate: dateInputValue(startDate) || legacyValues.startDate,
    endDate: dateInputValue(endDate) || legacyValues.endDate,
  };
}

export function displayDateRange(
  startDate?: string | Date | null,
  endDate?: string | Date | null,
  legacy?: string | null
) {
  const startValue = dateInputValue(startDate);
  const endValue = dateInputValue(endDate);
  if (!startValue && !endValue) return legacy || "";

  const legacyValues = legacyRangeInputValues(legacy);
  if (
    legacy &&
    startValue === legacyValues.startDate &&
    endValue === legacyValues.endDate
  ) {
    return legacy;
  }

  const start = startDate ? new Date(startDate) : null;
  const end = endDate ? new Date(endDate) : null;
  const startText = start && Number.isFinite(start.getTime())
    ? start.toLocaleDateString(undefined, { year: "numeric", month: "short" })
    : "";
  const endText = end && Number.isFinite(end.getTime())
    ? end.toLocaleDateString(undefined, { year: "numeric", month: "short" })
    : "";

  if (startText && endText) return `${startText} – ${endText}`;
  if (startText) return `${startText} – Present`;
  return "";
}

export function displayIssueDate(issueDate?: string | Date | null, legacy?: string | null) {
  if (issueDate) {
    const parsed = new Date(issueDate);
    if (Number.isFinite(parsed.getTime())) {
      return parsed.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
    }
  }
  return legacy || "";
}
