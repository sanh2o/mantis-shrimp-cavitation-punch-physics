#!/usr/bin/env python3
"""Generate web/data/study.json for mantis-shrimp-cavitation-punch-physics."""
from __future__ import annotations

import json
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "web" / "data" / "study.json"

RAW_JSON = r"""{
  "meta": {
    "num": 414,
    "slug": "mantis-shrimp-cavitation-punch-physics",
    "title": "Mantis Shrimp Cavitation-Punch Audit",
    "question": "How does a 10 cm peacock mantis shrimp hit like a .22 caliber bullet underwater — and boil the water itself?",
    "parent": "HydroAuditSeries",
    "section": "V",
    "section_name": "Wild animal, insect & biomechanical engineering",
    "places": [
      "GLOBAL",
      "AU",
      "ID",
      "PH"
    ],
    "note": "Parameters from published literature, engineering standards, or exact math; scenario presets are illustrative."
  },
  "rho": 1025,
  "strikers": [
    {
      "name": "Human underwater punch",
      "v_ms": 4.0
    },
    {
      "name": "Fast fish lunge",
      "v_ms": 8.0
    },
    {
      "name": "Propeller tip (cav onset)",
      "v_ms": 14.5
    },
    {
      "name": "Mantis shrimp club",
      "v_ms": 23.0
    },
    {
      "name": "Snapping shrimp jet",
      "v_ms": 32.0
    }
  ]
}"""


def main() -> None:
    data = json.loads(RAW_JSON)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Wrote {OUT}")


if __name__ == "__main__":
    main()
