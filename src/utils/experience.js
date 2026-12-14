import { profile } from "../config/profile.js";

/**
 * Parse a YYYY-MM-DD string or Date into { year, month, day } in UTC.
 */
function parseDateParts(input) {
  if (input instanceof Date) {
    return {
      year: input.getUTCFullYear(),
      month: input.getUTCMonth() + 1,
      day: input.getUTCDate(),
    };
  }
  if (typeof input === "string") {
    const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(input.trim());
    if (match) {
      return {
        year: Number(match[1]),
        month: Number(match[2]),
        day: Number(match[3]),
      };
    }
    const parsed = new Date(input);
    if (!Number.isNaN(parsed.getTime())) {
      return {
        year: parsed.getUTCFullYear(),
        month: parsed.getUTCMonth() + 1,
        day: parsed.getUTCDate(),
      };
    }
  }
  throw new Error(`Invalid date input: ${input}`);
}

function pluralize(count, unit) {
  return `${count} ${unit}${count === 1 ? "" : "s"}`;
}

/**
 * Compute dynamic experience from profile.joinDate (and optional profile.endDate).
 *
 * @param {Date|string} [now=new Date()] Reference date (ignored if endDate is set).
 * @param {{ joinDate?: string, endDate?: string|null }} [overrides] Optional overrides for testing.
 */
export function getExperience(now = new Date(), overrides = {}) {
  const joinDateStr = overrides.joinDate ?? profile.joinDate;
  const endDateStr =
    overrides.endDate !== undefined ? overrides.endDate : profile.endDate;

  const start = parseDateParts(joinDateStr);
  const end = parseDateParts(endDateStr ?? now);

  let totalMonths = (end.year - start.year) * 12 + (end.month - start.month);
  if (end.day < start.day) {
    totalMonths -= 1;
  }
  if (totalMonths < 0) {
    totalMonths = 0;
  }

  const wholeYears = Math.floor(totalMonths / 12);
  const remainingMonths = totalMonths % 12;
  // Round half-up to 1 decimal place so JS and Python match identically
  const decimal = Math.round((totalMonths / 12) * 10 + Number.EPSILON) / 10;

  let longLabel;
  if (totalMonths === 0) {
    longLabel = "0 months";
  } else if (wholeYears === 0) {
    longLabel = pluralize(remainingMonths, "month");
  } else if (remainingMonths === 0) {
    longLabel = pluralize(wholeYears, "year");
  } else {
    longLabel = `${pluralize(wholeYears, "year")} ${pluralize(remainingMonths, "month")}`;
  }

  let decimalLabel;
  if (totalMonths === 0) {
    decimalLabel = "0 months";
  } else if (wholeYears === 0) {
    decimalLabel = pluralize(remainingMonths, "month");
  } else if (remainingMonths === 0) {
    decimalLabel = pluralize(wholeYears, "year");
  } else {
    decimalLabel = `${decimal.toFixed(1)} years`;
  }

  let roundedLabel;
  if (wholeYears >= 1) {
    roundedLabel = `${wholeYears}+ ${wholeYears === 1 ? "year" : "years"}`;
  } else if (totalMonths > 0) {
    roundedLabel = "< 1 year";
  } else {
    roundedLabel = "0 months";
  }

  const compactLabel =
    wholeYears >= 1
      ? `${remainingMonths === 0 ? wholeYears : decimal.toFixed(1)} yrs`
      : `${totalMonths} mos`;

  return {
    totalMonths,
    wholeYears,
    remainingMonths,
    decimal,
    decimalLabel,
    longLabel,
    roundedLabel,
    compactLabel,
  };
}
