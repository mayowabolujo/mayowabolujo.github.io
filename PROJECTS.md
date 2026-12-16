# Mayowa Bolujo · Selected engineering work

[Try the interactive workbench](https://mayowabolujo.github.io/#work). The public examples are summaries, simulation output and browser adaptations. Original assessed code, supplied files, team submissions and personal identifiers stay private.

## Programming fundamentals

| Exercise | What it covers | Check or limitation |
|---|---|---|
| Student records, stock valuation and book catalogue | C structures, string parsing and file input | The archived code uses Microsoft-specific functions. It needs verification under Visual Studio. |
| Grocery list | C++ classes, validation, receipt formatting | A count of zero was rejected. One taxable $10 item produced $11.30. The interactive receipt is a JavaScript adaptation. |
| Motion on Earth and the Moon | Separate object classes and a provided driver | Compiled under C++17. The instructor supplied the main program. |
| Parallel RLC | Three component classes, 50 Hz input and file output | At 0.1 ms, the branch currents sum to 3.4866 A. Check rounding when adding printed values. |

The [simulated samples](assets/samples.js) are ordered by time in seconds, source voltage in volts and currents in amperes through the inductor, capacitor, resistor and total. A sum check tests internal consistency. It cannot establish physical accuracy.

## Exploring AI with Rostislav Sorokin

- **Diabetes classification.** On the 30% test split, the decision forest reached 93.0% accuracy and logistic regression reached 78.9%. This was a classroom comparison, with no clinical validation.
- **Penguin clustering.** K-means produced groups of 31, 33 and 39 observations from measurements. To assess alignment with species, compare the clusters to labels held out of training.
- **Mushroom classification.** At a threshold of 0.5, both classifiers matched all 2,437 validation labels. Check for overlap across splits before making claims about generalisation. These results cannot determine food safety.
- **ReValue AI.** A team proposal for comparing repair with component recovery. The separate [Python baseline](revalue/README.md) and tests were developed with AI assistance. They use invented data. No employer or customer data enters the project.

## Further reading

[Parallel RLC and startup error](https://mayowabolujo.github.io/work/circuit/) · [Model evaluation](https://mayowabolujo.github.io/work/evaluation/) · [The repair decision](https://mayowabolujo.github.io/work/repair/)
