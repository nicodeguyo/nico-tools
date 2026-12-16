"""Checked teaching models for the VBC quality pack.

Small pure functions that encode public program rules, so worked examples,
pictures and quiz answers all come from one place. Run `python vbc_quality_models.py`
to self-test. Figures marked YEARLY change by rule; re-check them against the
source named in vbc-quality.md before teaching.

All patients below are made up.
"""
from datetime import date


# ---------- 1. MA Stars: measure, rate, pay ----------

def stars_timeline(measurement_year: int) -> dict:
    """Care delivered in MY is rated the next October and paid two years after that."""
    return {
        "measurement_year": measurement_year,
        "ratings_published": f"October {measurement_year + 1}",
        "ratings_named": f"{measurement_year + 2} Star Ratings",
        "payment_year": measurement_year + 3,
    }


def measurement_year_for_payment(payment_year: int) -> int:
    return payment_year - 3


def ma_benchmark_bonus_points(stars: float | None, double_bonus_county: bool = False) -> float:
    """Percentage points added to the county benchmark. None = new or low-enrollment plan.
    Statutory. Benchmark caps can shrink the real increase."""
    if stars is None:
        return 3.5
    if stars >= 4.0:
        return 10.0 if double_bonus_county else 5.0
    return 0.0


def ma_rebate_share(stars: float) -> float:
    """Share of (benchmark - bid) the plan keeps as rebate. Statutory."""
    if stars >= 4.5:
        return 0.70
    if stars >= 3.5:
        return 0.65
    return 0.50


def ma_rebate_pmpm(benchmark: float, bid: float, stars: float, double_bonus_county: bool = False) -> float:
    """Rebate per member per month, before risk adjustment and benchmark caps (simplified)."""
    adj_benchmark = benchmark * (1 + ma_benchmark_bonus_points(stars, double_bonus_county) / 100)
    return round(max(adj_benchmark - bid, 0) * ma_rebate_share(stars), 2)


# ---------- 2. MSSP: three doors ----------

def mssp_shared_savings(savings: float, max_sharing_rate: float, quality_score: float,
                        met_standard: bool, met_alternative: bool) -> dict:
    """Door 1: met the quality performance standard -> full rate.
    Door 2: missed it but met the alternative standard -> rate scaled by quality score.
    Door 3: met neither -> no shared savings.
    quality_score is 0-1. Ignores the minimum savings rate and caps (simplified)."""
    if met_standard:
        door, rate = 1, max_sharing_rate
    elif met_alternative:
        door, rate = 2, max_sharing_rate * quality_score
    else:
        door, rate = 3, 0.0
    return {"door": door, "final_rate": round(rate, 4), "payment": round(savings * rate, 2)}


# ---------- 3. Controlling High Blood Pressure (CBP), simplified ----------

EXCLUSIONS = {"hospice", "palliative", "esrd", "dialysis", "kidney_transplant", "pregnancy",
              "died", "frailty_advanced_illness", "long_term_institutional"}


def cbp_member(m: dict, my: int) -> str:
    """Returns 'not_eligible', 'excluded', 'controlled' or 'not_controlled'.

    Teaching version of the HEDIS logic:
    - age 18-85 on Dec 31 of the measurement year
    - two hypertension-diagnosis visits on different dates, Jan 1 of the prior year to Jun 30 of MY
    - continuously enrolled
    - no required exclusion
    - representative BP = most recent valid reading in MY on or after the second diagnosis;
      several readings on that day -> lowest systolic and lowest diastolic
    - controlled = systolic < 140 and diastolic < 90; no reading = not controlled
    """
    age = my - m["birth_year"]
    if not 18 <= age <= 85 or not m.get("enrolled", True):
        return "not_eligible"
    dx = sorted({d for d in m["htn_dx_dates"] if date(my - 1, 1, 1) <= d <= date(my, 6, 30)})
    if len(dx) < 2:
        return "not_eligible"
    if EXCLUSIONS & set(m.get("flags", [])):
        return "excluded"
    second_dx = dx[1]
    valid = [r for r in m.get("bps", [])
             if r["date"].year == my and r["date"] >= second_dx and r.get("valid", True)]
    if not valid:
        return "not_controlled"
    last_day = max(r["date"] for r in valid)
    same_day = [r for r in valid if r["date"] == last_day]
    sys_, dia = min(r["sys"] for r in same_day), min(r["dia"] for r in same_day)
    return "controlled" if sys_ < 140 and dia < 90 else "not_controlled"


def cbp_rate(members: list[dict], my: int) -> dict:
    results = [cbp_member(m, my) for m in members]
    den = sum(r in ("controlled", "not_controlled") for r in results)
    num = results.count("controlled")
    return {"denominator": den, "numerator": num, "excluded": results.count("excluded"),
            "not_eligible": results.count("not_eligible"),
            "rate": round(num / den, 3) if den else None, "by_member": results}


def _d(s: str) -> date:
    return date.fromisoformat(s)


# Eight made-up members, each built to carry one teaching point (MY 2026).
SAMPLE_MEMBERS = [
    {"id": "A plain control", "birth_year": 1960, "htn_dx_dates": [_d("2025-03-01"), _d("2025-09-10")],
     "bps": [{"date": _d("2026-05-02"), "sys": 132, "dia": 84}]},
    {"id": "B Maria: last reading wins", "birth_year": 1959, "htn_dx_dates": [_d("2025-02-01"), _d("2025-09-15")],
     "bps": [{"date": _d("2026-03-01"), "sys": 128, "dia": 80}, {"date": _d("2026-11-20"), "sys": 146, "dia": 88}]},
    {"id": "C no reading", "birth_year": 1970, "htn_dx_dates": [_d("2025-06-01"), _d("2025-12-01")], "bps": []},
    {"id": "D same-day lowest", "birth_year": 1948, "htn_dx_dates": [_d("2025-04-04"), _d("2026-02-02")],
     "bps": [{"date": _d("2026-10-10"), "sys": 150, "dia": 86}, {"date": _d("2026-10-10"), "sys": 138, "dia": 92},
             {"date": _d("2026-10-10"), "sys": 142, "dia": 88}]},
    {"id": "E one diagnosis", "birth_year": 1965, "htn_dx_dates": [_d("2026-01-20")],
     "bps": [{"date": _d("2026-06-01"), "sys": 120, "dia": 78}]},
    {"id": "F hospice", "birth_year": 1945, "htn_dx_dates": [_d("2025-01-10"), _d("2025-05-10")],
     "flags": ["hospice"], "bps": [{"date": _d("2026-04-01"), "sys": 160, "dia": 95}]},
    {"id": "G ED reading ignored", "birth_year": 1958, "htn_dx_dates": [_d("2025-07-07"), _d("2026-03-03")],
     "bps": [{"date": _d("2026-08-08"), "sys": 134, "dia": 82},
             {"date": _d("2026-12-01"), "sys": 170, "dia": 100, "valid": False}]},
    {"id": "H too old", "birth_year": 1938, "htn_dx_dates": [_d("2025-02-02"), _d("2025-08-08")],
     "bps": [{"date": _d("2026-02-02"), "sys": 130, "dia": 80}]},
]


def _selftest() -> None:
    assert stars_timeline(2025) == {"measurement_year": 2025, "ratings_published": "October 2026",
                                    "ratings_named": "2027 Star Ratings", "payment_year": 2028}
    assert measurement_year_for_payment(2030) == 2027
    assert [ma_rebate_share(s) for s in (3.0, 3.5, 4.0, 4.5, 5.0)] == [0.5, 0.65, 0.65, 0.7, 0.7]
    assert ma_benchmark_bonus_points(3.5) == 0 and ma_benchmark_bonus_points(4.0) == 5
    assert ma_benchmark_bonus_points(None) == 3.5 and ma_benchmark_bonus_points(4.5, True) == 10
    # 3.5 -> 4.0 stars on a $1,000 benchmark and a $900 bid: $65.00 -> $97.50 per member per month
    assert ma_rebate_pmpm(1000, 900, 3.5) == 65.0 and ma_rebate_pmpm(1000, 900, 4.0) == 97.5
    assert mssp_shared_savings(10_000_000, 0.50, 0.80, True, True)["payment"] == 5_000_000
    assert mssp_shared_savings(10_000_000, 0.50, 0.80, False, True)["payment"] == 4_000_000
    assert mssp_shared_savings(10_000_000, 0.50, 0.80, False, False)["payment"] == 0
    r = cbp_rate(SAMPLE_MEMBERS, 2026)
    assert r["by_member"] == ["controlled", "not_controlled", "not_controlled", "controlled",
                              "not_eligible", "excluded", "controlled", "not_eligible"], r["by_member"]
    assert (r["numerator"], r["denominator"], r["rate"]) == (3, 5, 0.6)
    print("PASS: stars timeline, MA bonus and rebate, MSSP three doors, CBP 3/5 = 60%")


if __name__ == "__main__":
    _selftest()
