<div align="center">

# Physics-guided multi-agent collaboration with Gaia-MAT for waterflooded reservoir development optimization

[![MIT code](assets/license.svg)](LICENSE)
[![OPM Flow](assets/benchmark.svg)](#verified-norne-results)
[![Archive verification](assets/reproduce.svg)](#quickstart)
[![Figshare DOI reserved](https://img.shields.io/badge/Figshare-DOI_reserved-174f91)](https://doi.org/10.6084/m9.figshare.35263435)

Yongan Zhang<sup>a,b,c</sup>, Yitao Yu<sup>d</sup>, Youzhuang Sun<sup>d</sup>, An Gong<sup>d</sup>, Yizheng Li<sup>a,c,*</sup>, Yuntian Chen<sup>c,e,*</sup>, Zhangxing Chen<sup>c,*</sup>

[Project showcase and author affiliations](https://yonganzhang.github.io/Gaia-MAT-Waterflood/)

**24D controls · 3 simulations per run · +US$512M mean ΔNPV₈ · 78.9 GWh / 35.5 kt CO₂ avoided in the pumping scenario**

[![Gaia-MAT animated verification loop](docs/assets/overview_anim.svg)](https://yonganzhang.github.io/Gaia-MAT-Waterflood/#method)

</div>

## Verified Norne results

Across ten primary runs with three OPM Flow calls each, mean ΔNPV₈ was +US$512.15 million, cumulative forecast oil increased 11.63% and cumulative injection fell 10.58%. At a flat US$65.16/bbl, the mean gain was US$286.64 million. The pumping scenario (200 bar, 70% efficiency and 0.45 kg CO₂/kWh) yields 7.94 kWh/m³, 78.9 GWh and 35.5 kt CO₂ avoided.

## Architecture

![Figure 1. Gaia-MAT workflow](assets/fig1.png)

Seven disciplinary evidence slices feed synthesis, Transformer surrogate screening and closed-loop OPM Flow verification. Specialist links are schematic. The schedule shows log₁₀ target-rate multipliers. Illustration elements were prepared with generative AI assistance.

## Table 2. Comparative and ablation performance

Economic values are best feasible ΔNPV₈ in million US dollars. Repeated-run statistics use incumbents. Calls counts new full-physics simulations per run unless indicated. Oil and water are changes relative to the historical schedule.

 | Method | Calls | Mean | SD | Median | IQR | Oil (%) | Water (%) | 
 | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | 
 | Uniform scaling (1D sweep) | 7 | +62.62 | --- | +62.62 | --- | +10.34 | +19.62 | 
 | Stage-wise greedy (Stage 1) | 5 | +42.25 | --- | +42.25 | --- | +1.70 | +1.55 | 
 | Stage-wise greedy (full sweep) | 31 | +272.37 | --- | +272.37 | --- | +15.51 | +19.88 | 
 | Random search (best of 3) | 3 | +247.01 | --- | +247.01 | --- | +18.81 | +24.43 | 
 | Non-agent pool (90th percentile) | --- | +201.95 | --- | --- | --- | --- | --- | 
 | Pure surrogate (10 finalists) | 41 total | +26.69 | 5.57 | +26.60 | 4.40 | +1.29 | +0.00 | 
 | Training archive lookup | 0 | +328.26 | --- | +328.26 | --- | +13.31 | +9.09 | 
 | Surrogate-assisted DE (5 seeds) | 3 | +448.64 | 17.69 | +448.07 | 10.24 | +20.83 | +12.62 | 
 | Reservoir-only agent (10 runs) | 3 | +295.43 | 63.66 | +306.54 | 63.80 | +3.19 | -12.97 | 
 | Gaia-MAT without subsurface priors (10 runs) | 3 | +507.94 | 20.28 | +511.17 | 34.37 | +10.61 | -12.68 | 
 | Gaia-MAT (10 runs) | 3 | +512.15 | 29.94 | +522.87 | 17.66 | +11.63 | -10.58 | 

## Quickstart

```sh
python3 -m venv .venv
. .venv/bin/activate
python -m pip install -r requirements.txt
./code/run
```

The entry point checks Table 2, recomputes flat-price and pumping metrics, and evaluates archived surrogate predictions. It writes JSON to **results/**. See [data contents and rerun requirements](data/README.md).

## Data archive

The Figshare deposit is a draft with reserved DOI [10.6084/m9.figshare.35263435](https://doi.org/10.6084/m9.figshare.35263435). The repository includes the verification data and code.

## Citation

```bibtex
@unpublished{zhang2026gaiamat,
  title = {Physics-guided multi-agent collaboration with Gaia-MAT for waterflooded reservoir development optimization},
  author = {Yongan Zhang and Yitao Yu and Youzhuang Sun and An Gong and Yizheng Li and Yuntian Chen and Zhangxing Chen},
  year = {2026},
  note = {Manuscript}
}
```

Code is MIT-licensed. Data have [separate terms and attribution](data/LICENSES/scope.md).
