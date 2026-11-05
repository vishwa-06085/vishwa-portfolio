type DateLike = Date | string | number | null | undefined;

function timestamp(value: DateLike): number | null {
  if (value === null || value === undefined || value === "") return null;
  const parsed = value instanceof Date ? value.getTime() : new Date(value).getTime();
  return Number.isFinite(parsed) ? parsed : null;
}

function legacyTimestamp(value: DateLike): number | null {
  const direct = timestamp(value);
  if (direct !== null) return direct;
  if (typeof value !== "string") return null;

  const year = value.match(/\b(?:19|20)\d{2}\b/)?.[0];
  return year ? Date.UTC(Number(year), 0, 1) : null;
}

export function compareNewest<T extends { _id?: unknown; createdAt?: DateLike }>(
  left: T,
  right: T,
  dateOf: (item: T) => DateLike
): number {
  const leftDate = timestamp(dateOf(left));
  const rightDate = timestamp(dateOf(right));
  if (leftDate !== null || rightDate !== null) {
    if (leftDate === null) return 1;
    if (rightDate === null) return -1;
    if (leftDate !== rightDate) return rightDate - leftDate;
  }

  const leftCreated = timestamp(left.createdAt);
  const rightCreated = timestamp(right.createdAt);
  if (leftCreated !== null && rightCreated !== null && leftCreated !== rightCreated) {
    return rightCreated - leftCreated;
  }
  return String(left._id ?? "").localeCompare(String(right._id ?? ""));
}

export function legacyDateTimestamp(value: DateLike): number | null {
  return legacyTimestamp(value);
}
