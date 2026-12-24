# Mantis Shrimp Cavitation-Punch Audit

> **How does a 10 cm peacock mantis shrimp hit like a .22 caliber bullet underwater — and boil the water itself?**

Its saddle-spring club fires at 23 m/s (10,400 g acceleration), slashing local pressure below seawater vapor pressure to pop a cavitation bubble that hits a second time even if the punch misses!

- **Live interactive site:** [https://sanh2o.github.io/mantis-shrimp-cavitation-punch-physics/](https://sanh2o.github.io/mantis-shrimp-cavitation-punch-physics/)
- **Study ID:** Tier 3 `#414` · Wild animal, insect & biomechanical engineering · Parent: `HydroAuditSeries`
- **Coverage:** GLOBAL, AU, ID, PH

## Practical takeaway

- Cavitation isn't just a shrimp superpower — it's the #1 enemy of ship propellers, dam spillways, and hydraulic pumps.
- Use the exact same Bernoulli speed limit (~14 m/s at shallow depth) to estimate when fast submerged blades begin pitting steel.

## Reproduce locally

```bash
python3 scripts/build_data.py
node --test tests/model.test.mjs
python3 scripts/qa_domain.py
node scripts/results.mjs
```

Generated numbers and commentary are written deterministically to [`results/RESULTS.md`](results/RESULTS.md) and [`results/results.csv`](results/results.csv). Zero LLM calls run in this pipeline.

## What this calculation cannot say

- Cavitation number σ depends on club bluntness and dissolved gas nuclei; σ ≈ 1 gives the baseline onset estimate.

## License

MIT License — see [`LICENSE`](LICENSE).
