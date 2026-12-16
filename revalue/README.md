# ReValue AI | Synthetic baseline

An AI-assisted portfolio extension of a proposal by Mayowa Bolujo and Rostislav Sorokin for SEA100. The original project proposed a system. This new experiment tests the evaluation workflow on invented records. No EcoFlow or customer data is used.

[Read the repair study](https://mayowabolujo.github.io/work/repair/) · [Try the break-even calculation](https://mayowabolujo.github.io/?demo=revalue#work)

## Reproduce

Use Python 3.12 in a fresh virtual environment. Run from this directory.

    python -m pip install -r requirements.txt
    python -m unittest
    python experiment.py

## What is measured?

Each example has age in years, a condition rating from 1 to 5, comparable price and asking price in simulated dollars. The generator creates an eventual resale price and a binary sale within an illustrative window of 30 days. Eventual prices are simulated for every item, even when the 30-day sale fails. No observations are censored. These simplified targets do not model an actual inventory.

Use the first 960 examples to fit models and the final 240 to evaluate once. No tuning. Seed 42. The split is in generation order, with no real temporal shift. Standardization is fitted inside the classification pipeline.

| Task | Reference | Fitted model |
|---|---|---|
| Price, mean absolute error | Training median $154.56 error | Linear regression $42.40 error |
| Sale, positive-class F1 | Majority 0.000 | Logistic regression 0.663 |

Predicted sale at the default 0.5 cutoff. Of 91 simulated sales, 58 were detected and 33 missed. Of 149 remaining items, 26 were flagged incorrectly and 123 rejected correctly. The majority rule always predicts no sale. Its zero F1 hides 149 correct negatives.

The generator deliberately uses linear terms and a logistic link. These models have an advantage by construction. Results only check the pipeline. The portfolio calculator separately assumes a guaranteed sale and compares net proceeds. Neither tool establishes real prices, safety or profitability.

## Next study

Obtain permission for de-identified sale and repair outcomes. Define the decision timestamp, exclude later information, keep repeat units together and test on later months. Track unsold items separately from records without 30 days of follow-up. Compare errors by category, check probability calibration and expected losses, and route uncertain decisions to a technician.
