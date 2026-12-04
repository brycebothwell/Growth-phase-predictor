# SLOfit research model

The default research interface uses two fitted random forests trained on height trajectories from the [SLOfit adult height study](https://doi.org/10.1371/journal.pone.0281960) (Mlakar et al., 2023). Only trained trees are included. No original height records, dates of birth, participant identifiers or individual evaluations are shipped. The study article is CC BY 4.0 and links an [external data repository](https://repo.ijs.si/mihamlakar/height-forecasting). Attribution does not assert a license over the source dataset.

Inputs are the last three standing heights with approximately 9–13 months between measurements and a latest age of 10–16. The model was fitted on annual, birthday-interpolated heights. There is no clinically validated timing range or calibrated probability; do not use the estimates to determine treatment timing. It estimates statural PHV, not mandibular growth.

A held-out SLOfit comparison, using a conservative input availability lag, showed a lower pre-peak timing MAE than v1 (8.4 versus 10.7 months in boys, 6.9 versus 11.5 months in girls). This did not establish general superiority: an independent Chard check included just three girls, and the Berkeley and Harpenden holdouts showed inconsistent results for boys. The older research beta was sometimes better, including earlier estimates in girls.

The previous [v1 calculator](legacy.html) and the [Berkeley/Harpenden v2 research beta](trained.html) remain available. No patient-entered data are sent from the calculator. Only the model assets are fetched.

## Interface update — 4 December 2026

The main page is titled PHV Calculator. The pilot heading, treatment-timing banner and expanded supported-input-range section were removed at the user's request. Numerical domain checks still reject unsupported inputs. The fitted models and mean predicted PHV ages are unchanged.

The original result layout is restored: latest annualized velocity, observed trend, most likely phase, estimated PHV age, phase bars, model-estimate span, height history and velocity plots, dated interval table, printing and CSV export. Phase bars count the fraction of fitted trees placing the latest age pre/near/post PHV (near = ±6 months). “Most likely phase” is the largest tree-support category; an exact tie is indeterminate. The 5th–95th percentile span is dispersion of tree point estimates, **not** a patient prediction interval. Tree votes are not calibrated clinical probabilities.

The graphs show all entered observations and interval velocities; the current predictor still uses the newest three only. They connect observed measurements and mark the model's predicted peak age, without inventing a trained future-height curve. The prior v2 calibration text was removed from the SLOfit results because it did not describe this model. Checks: `node tests/slo-interface.cjs` verifies numerical parity against the preceding release, tree summaries, domain guards, history retention, result rendering, input invalidation and print controls.
