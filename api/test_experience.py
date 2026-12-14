import unittest
from api.experience import get_experience


class TestExperience(unittest.TestCase):
    def test_december_2026(self):
        exp = get_experience("2026-12-14")
        self.assertEqual(exp["totalMonths"], 27)
        self.assertEqual(exp["wholeYears"], 2)
        self.assertEqual(exp["remainingMonths"], 3)
        self.assertEqual(exp["decimal"], 2.3)
        self.assertEqual(exp["decimalLabel"], "2.3 years")
        self.assertEqual(exp["longLabel"], "2 years 3 months")
        self.assertEqual(exp["roundedLabel"], "2+ years")

    def test_less_than_one_year(self):
        exp = get_experience("2025-02-10")
        self.assertEqual(exp["totalMonths"], 5)
        self.assertEqual(exp["longLabel"], "5 months")
        self.assertEqual(exp["roundedLabel"], "< 1 year")

    def test_exact_years(self):
        exp = get_experience("2026-09-01")
        self.assertEqual(exp["totalMonths"], 24)
        self.assertEqual(exp["decimalLabel"], "2 years")
        self.assertEqual(exp["longLabel"], "2 years")

    def test_day_before_joining_day(self):
        exp = get_experience("2025-09-14", join_date="2024-09-15")
        self.assertEqual(exp["totalMonths"], 11)
        self.assertEqual(exp["longLabel"], "11 months")

    def test_end_date_freezes_calculation(self):
        exp = get_experience("2030-01-01", join_date="2024-09-01", end_date="2025-10-01")
        self.assertEqual(exp["totalMonths"], 13)
        self.assertEqual(exp["longLabel"], "1 year 1 month")
        self.assertEqual(exp["roundedLabel"], "1+ year")


if __name__ == "__main__":
    unittest.main()
