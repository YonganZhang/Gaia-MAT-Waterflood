# Gaia-MAT verification data

| File | Contents |
| --- | --- |
| `table2.csv` | Exact Table 2 values from the final manuscript. Monetary results are million US dollars. |
| `source_provenance.json` | Title, author order and SHA256 of the final GO manuscript package used for these checks. |
| `benchmark_sources.json` | Published non-agent and matched-cohort aggregates used for exact display-value checks. |
| `opm_trajectories.csv` | OPM Flow cumulative field oil, water injection and water production in standard m³. Time is days after 1997-11-06. Includes historical, primary and ablation incumbents, DE proposals, the feasible archive winner and the first greedy stage. |
| `run_events.jsonl` | Structured records extracted from benchmark results. Team entries contain round incumbents. DE entries contain each simulated proposal and its feasibility. |
| `surrogate_candidates.csv` | Paired proxy predictions and OPM objectives for the ten water-calibrated candidates for each of two oil-production horizons. |
| `LICENSES/` | Data licensing and Norne attribution. |

The verification uses the simulator's cumulative totals, recomputes the flat-price economics and pumping scenario, and validates Table 2 against archived trajectories and published aggregates. The evaluation also measures prediction error and ranking fidelity for the released candidates. The full 7,400-case training archive, 500-case validation set, model weights, and provider-dependent agent workflow are required for a full rerun.

Norne input data and provenance are available through the [OPM repository](https://github.com/OPM/opm-data/tree/master/norne) and the [Gaia Norne data release](https://github.com/YonganZhang/gaia-norne-data).
