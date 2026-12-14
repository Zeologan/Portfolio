import json
import os
from datetime import date, datetime
from decimal import Decimal, ROUND_HALF_UP

PROFILE_PATH = os.path.join(os.path.dirname(__file__), "..", "data", "profile.json")


def load_profile() -> dict:
    with open(PROFILE_PATH, encoding="utf-8") as f:
        return json.load(f)


def _parse_date(value) -> date:
    if isinstance(value, datetime):
        return value.date()
    if isinstance(value, date):
        return value
    if isinstance(value, str):
        return date.fromisoformat(value.strip()[:10])
    raise ValueError(f"Invalid date input: {value}")


def _pluralize(count: int, unit: str) -> str:
    return f"{count} {unit}{'' if count == 1 else 's'}"


def get_experience(now=None, join_date=None, end_date=...) -> dict:
    """Compute experience matching src/utils/experience.js using data/profile.json."""
    profile = load_profile()
    join_str = join_date if join_date is not None else profile["joinDate"]
    effective_end = profile.get("endDate") if end_date is ... else end_date

    start = _parse_date(join_str)
    end = _parse_date(effective_end if effective_end is not None else (now or date.today()))

    total_months = (end.year - start.year) * 12 + (end.month - start.month)
    if end.day < start.day:
        total_months -= 1
    if total_months < 0:
        total_months = 0

    whole_years = total_months // 12
    remaining_months = total_months % 12
    decimal_val = float(
        (Decimal(total_months) / Decimal(12)).quantize(Decimal("0.1"), rounding=ROUND_HALF_UP)
    )

    if total_months == 0:
        long_label = "0 months"
        decimal_label = "0 months"
    elif whole_years == 0:
        long_label = _pluralize(remaining_months, "month")
        decimal_label = long_label
    elif remaining_months == 0:
        long_label = _pluralize(whole_years, "year")
        decimal_label = long_label
    else:
        long_label = f"{_pluralize(whole_years, 'year')} {_pluralize(remaining_months, 'month')}"
        decimal_label = f"{decimal_val:.1f} years"

    if whole_years >= 1:
        rounded_label = f"{whole_years}+ {'year' if whole_years == 1 else 'years'}"
    elif total_months > 0:
        rounded_label = "< 1 year"
    else:
        rounded_label = "0 months"

    compact_label = (
        f"{whole_years if remaining_months == 0 else f'{decimal_val:.1f}'} yrs"
        if whole_years >= 1
        else f"{total_months} mos"
    )

    return {
        "totalMonths": total_months,
        "wholeYears": whole_years,
        "remainingMonths": remaining_months,
        "decimal": decimal_val,
        "decimalLabel": decimal_label,
        "longLabel": long_label,
        "roundedLabel": rounded_label,
        "compactLabel": compact_label,
    }
