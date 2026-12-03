# SLOfit research model

The default research interface uses two fitted random forests trained on height trajectories from the [SLOfit adult height study](https://doi.org/10.1371/journal.pone.0281960) (Mlakar et al., 2023). Only trained trees are included. No original height records, dates of birth, participant identifiers or individual evaluations are shipped. The study article is CC BY 4.0 and links an [external data repository](https://repo.ijs.si/mihamlakar/height-forecasting). Attribution does not assert a license over the source dataset.

Inputs are the last three standing heights with approximately 9–13 months between measurements and a latest age of 10–16. The model was fitted on annual, birthday-interpolated heights. There is no clinically validated timing range or calibrated probability; do not use the estimates to determine treatment timing. It estimates statural PHV, not mandibular growth.

A held-out SLOfit comparison, using a conservative input availability lag, showed a lower pre-peak timing MAE than v1 (8.4 versus 10.7 months in boys, 6.9 versus 11.5 months in girls). This did not establish general superiority: an independent Chard check included just three girls, and the Berkeley and Harpenden holdouts showed inconsistent results for boys. The older research beta was sometimes better, including earlier estimates in girls.

The previous [v1 calculator](legacy.html) and the [Berkeley/Harpenden v2 research beta](trained.html) remain available. No patient-entered data are sent from the calculator. Only the model assets are fetched.
