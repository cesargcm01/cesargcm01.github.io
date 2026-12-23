"""Build the weekly failure-rate control chart data for the website.

Download the public SECOM dataset (https://doi.org/10.24432/C54305), then run:
    python scripts/secom_weekly_failures.py <folder containing secom_labels.data>
"""
import json
import sys
from collections import defaultdict
from datetime import datetime, timedelta
from math import sqrt
from pathlib import Path

source = Path(sys.argv[1]) / "secom_labels.data"
target = Path(__file__).parent.parent / "src" / "data" / "secom-weekly.json"

weeks = defaultdict(lambda: [0, 0])
for line in source.read_text().splitlines():
    if not line.strip():
        continue
    label, stamp = line.split(" ", 1)
    day = datetime.strptime(stamp.strip().strip('"'), "%d/%m/%Y %H:%M:%S").date()
    week = weeks[day - timedelta(days=day.weekday())]
    week[0] += 1
    week[1] += label == "1"

total = sum(n for n, _ in weeks.values())
fails = sum(f for _, f in weeks.values())
mean = fails / total

rows = []
for monday, (n, failed) in sorted(weeks.items()):
    # p-chart: three-sigma upper limit, which depends on the units tested that week.
    limit = mean + 3 * sqrt(mean * (1 - mean) / n)
    rows.append({
        "week": monday.isoformat(),
        "tested": n,
        "failed": failed,
        "rate": round(100 * failed / n, 2),
        "limit": round(100 * limit, 2),
    })

result = {"tested": total, "failed": fails, "mean": round(100 * mean, 2), "weeks": rows}
target.write_text(json.dumps(result, indent=2) + "\n")

for r in rows:
    print(r, "ABOVE LIMIT" if r["rate"] > r["limit"] else "")
for name, part in (("first six weeks", rows[:6]), ("remaining weeks", rows[6:])):
    n, f = sum(r["tested"] for r in part), sum(r["failed"] for r in part)
    print(f"{name}: {f}/{n} = {100 * f / n:.1f}%")
