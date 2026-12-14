import test from "node:test";
import assert from "node:assert/strict";
import { getExperience } from "./experience.js";

test("December 2026 yields 2 years 3 months (2.3 years)", () => {
  const exp = getExperience("2026-12-14");
  assert.equal(exp.totalMonths, 27);
  assert.equal(exp.wholeYears, 2);
  assert.equal(exp.remainingMonths, 3);
  assert.equal(exp.decimal, 2.3);
  assert.equal(exp.decimalLabel, "2.3 years");
  assert.equal(exp.longLabel, "2 years 3 months");
  assert.equal(exp.roundedLabel, "2+ years");
});

test("Less than 1 year (e.g., 5 months)", () => {
  const exp = getExperience("2025-02-10");
  assert.equal(exp.totalMonths, 5);
  assert.equal(exp.wholeYears, 0);
  assert.equal(exp.remainingMonths, 5);
  assert.equal(exp.longLabel, "5 months");
  assert.equal(exp.decimalLabel, "5 months");
  assert.equal(exp.roundedLabel, "< 1 year");
});

test("Exact years (24 months on 2026-09-01)", () => {
  const exp = getExperience("2026-09-01");
  assert.equal(exp.totalMonths, 24);
  assert.equal(exp.wholeYears, 2);
  assert.equal(exp.remainingMonths, 0);
  assert.equal(exp.decimal, 2);
  assert.equal(exp.decimalLabel, "2 years");
  assert.equal(exp.longLabel, "2 years");
  assert.equal(exp.roundedLabel, "2+ years");
});

test("Day of month before joining day decrements month count", () => {
  const exp = getExperience("2025-09-14", { joinDate: "2024-09-15" });
  assert.equal(exp.totalMonths, 11);
  assert.equal(exp.wholeYears, 0);
  assert.equal(exp.remainingMonths, 11);
  assert.equal(exp.longLabel, "11 months");
});

test("endDate freezes experience calculation regardless of now", () => {
  const exp = getExperience("2030-01-01", {
    joinDate: "2024-09-01",
    endDate: "2025-10-01",
  });
  assert.equal(exp.totalMonths, 13);
  assert.equal(exp.longLabel, "1 year 1 month");
  assert.equal(exp.roundedLabel, "1+ year");
});

test("Date before joinDate clamps to 0 months", () => {
  const exp = getExperience("2024-01-01");
  assert.equal(exp.totalMonths, 0);
  assert.equal(exp.longLabel, "0 months");
});
