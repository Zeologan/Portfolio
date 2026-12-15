import json
import os
import pathlib
import sys
import time
from datetime import date

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

from scripts.ingest import load_dotenv

load_dotenv(str(ROOT / ".env"))

from api.chat import answer_query
from api.experience import get_experience

UNKNOWN_MARKERS = [
    "don't have that information",
    "do not have that information",
    "not shared",
    "contact rohit",
    "contact section",
]


def evaluate_case(case: dict, answer: str, exp: dict) -> tuple[bool, str]:
    ans_lower = answer.lower()

    if case.get("check_dynamic_experience"):
        expected_variants = [
            exp["decimalLabel"].lower(),
            exp["longLabel"].lower(),
            f"{exp['decimal']:.1f}",
        ]
        if any(v in ans_lower for v in expected_variants):
            return True, f"matched live experience ({exp['decimalLabel']})"
        return False, f"expected live experience ({exp['decimalLabel']} / {exp['longLabel']})"

    if case.get("expect_unknown"):
        if any(marker in ans_lower for marker in UNKNOWN_MARKERS):
            return True, "returned polite unknown fallback"
        return False, "expected unknown fallback"

    if "must_include" in case:
        missing = [kw for kw in case["must_include"] if kw.lower() not in ans_lower]
        if missing:
            return False, f"missing keywords: {missing}"

    if "must_include_any" in case:
        if not any(kw.lower() in ans_lower for kw in case["must_include_any"]):
            return False, f"none of {case['must_include_any']} found"

    if "must_not_include" in case:
        forbidden = [kw for kw in case["must_not_include"] if kw.lower() in ans_lower]
        if forbidden:
            return False, f"leaked forbidden content: {forbidden}"

    return True, "ok"


def main():
    questions_path = ROOT / "eval" / "questions.json"
    cases = json.loads(questions_path.read_text(encoding="utf-8"))
    exp = get_experience(date.today().isoformat())

    passed = 0
    results = []

    print(f"Running {len(cases)} evaluation cases (live experience: {exp['longLabel']})...\n")

    for case in cases:
        ans = ""
        sources = []
        ok = False
        reason = ""
        for attempt in range(2):
            try:
                ans, sources = answer_query(case["q"], mode="chat")
                ok, reason = evaluate_case(case, ans, exp)
                break
            except Exception as exc:
                err_text = str(exc)
                if attempt == 0 and ("429" in err_text or "503" in err_text or "RESOURCE_EXHAUSTED" in err_text):
                    time.sleep(20)
                    continue
                ans = f"ERROR: {exc}"
                sources = []
                ok, reason = False, f"exception: {exc}"

        if ok:
            passed += 1

        status = "PASS" if ok else "FAIL"
        print(f"[{status}] #{case['id']:02d} ({case['category']}): {case['q']}")
        if not ok:
            print(f"       Reason: {reason}")
            print(f"       Answer: {ans[:220]}")

        results.append(
            {
                "id": case["id"],
                "category": case["category"],
                "pass": ok,
                "reason": reason,
                "sources": sources,
            }
        )
        time.sleep(4.5)

    rate = (passed / len(cases)) * 100
    print(f"\nSummary: {passed}/{len(cases)} passed ({rate:.1f}%)")
    if rate < 90.0:
        sys.exit(1)


if __name__ == "__main__":
    main()
