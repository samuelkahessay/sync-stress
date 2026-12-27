## What happens when we know the answer in advance?

We created 1,000 simulated studies in which synchrony modestly weakened the link between a mother’s depression symptoms and her child’s emotional difficulties. Using the same type of model as the published study, the main test detected the interaction only 108 times. In 201 studies, the model could give no usable estimate at all.

**All the numbers here come from simulations.** The main report covers 14,300 computer-generated groups of families, called cohorts. Separate simulations check how well the calculations work. There are no individual records from the published study here.

### What did the computer create?

Each mother and infant had a series of **respiratory sinus arrhythmia (RSA)** readings. RSA measures how heart rate varies with breathing. **Synchrony** describes how the baby's readings tend to change as the mother's readings rise or fall.

The computer also generated maternal symptom scores at six months and child scores for inward distress at 24 months. It could set how strongly the two scores were related and whether synchrony changed that relationship.

An **interaction** of -0.15 means that at one standard deviation above average synchrony, a symptom link of 0.20 falls to 0.05. A standard deviation is a unit of spread. An interaction of zero leaves the link unchanged.

### Three ways to look for the interaction

- **Raw scores.** Calculate each pair's slope from its recordings and use that score directly. Measurement noise can make the interaction look smaller.
- **Joint model.** Estimate the unseen synchrony of each pair and the symptom link together. Both the average and the spread of child scores help determine the answer. The project implemented the published equations independently. It did not compare the results with the original software.
- **Average score model.** Estimate synchrony from the recordings first. Pull each pair's estimate closer to the group average when the recording gives less precise information. Then test whether average child scores vary as predicted. The calculation includes uncertainty from estimating synchrony.

A **p-value** tells us how often a result at least this extreme would occur if there were no interaction and the test assumptions held. A test counts as **significant** here when its p-value is below .05. A well-calibrated test should flag about 5% of studies with no interaction. If the interaction exists, the fraction detected is the test's **power**. The table includes all cohorts. A failed fit counts as no detection.

### How often did each method detect a pattern?

The smaller design has 166 pairs, three minutes of play, and 31% loss before follow-up. Unlike the published sample, every simulated family starts with a symptom score and, in these rows, a complete recording. The larger proposal has 800 pairs, 30 minutes of play, and 25% loss. The table uses mother-reported child scores.

| Design and true interaction | Raw scores | Joint model | Average score model |
|---|---|---|---|
| Smaller, zero | 6.6% | 5.2% | 2.1% |
| Smaller, -0.15 | 10.5% | 10.8% | 3.2% |
| Smaller, -0.50 | 41.7% | 47.5% | 14.7% |
| Larger, zero | 3.2% | 4.4% | 4.4% |
| Larger, -0.15 | 82.8% | 82.8% | 81.6% |

For the smaller design at -0.15, the joint model gave 799 usable estimates. The same 108 detections are 13.5% of those 799, or 10.8% of all 1,000. Among detections, the median size was 0.32, more than twice the true size. The sign was wrong in 12% of detections.

Even at -0.50, adding the short synchrony score did almost nothing to improve predictions for new families. Finding a group pattern and forecasting an individual child's score are different tasks.

### What made a larger study less successful?

With 800 pairs and three minutes of play, the average score model detected -0.15 in 16% of simulations. At ten minutes it reached 54%, and at 30 minutes it reached 74%. This comparison kept follow-up loss at 31% throughout, higher than the 25% in the proposal. Each combination used 200 cohorts.

In another experiment, some families missed follow-up, some recordings lost sections when infants were upset, and successive readings were related. Symptom scores contained errors and child scores clustered near one end of the scale. With these problems together, detection by the average score model fell from 81.6% to 38.0% in the larger design. This experiment cannot isolate the cost of any one problem.

### Can the model give synchrony credit for something else?

Imagine a hidden factor that weakens the symptom link in some families and strengthens it in others. At high symptom levels, child scores may spread further apart. The joint model can use that spread as evidence for synchrony even when the hidden factor is unrelated to the recordings. [C-AUD-08]

The **Wald test** compares an estimate with its standard error, a measure of uncertainty. The **likelihood-ratio test** compares how well the model fits with and without the interaction. Both use the same smaller design below. Synchrony itself has no role.

| Hidden interaction | Wald test on original units | Likelihood ratio | Average score model |
|---|---|---|---|
| Zero | 5.2% | 10.2% | 2.1% |
| -0.15 | 6.7% | 12.3% | 2.2% |
| -0.30 | 9.6% | 23.1% | 1.8% |
| -0.50 | 14.2% | 58.0% | 2.8% |

The likelihood ratio already flags too many studies in the first row. It includes problematic fits and is useful here as a warning. A Wald test after converting the coefficient to standard units also flagged too many, 15.5% in that row. The main results use the original units.

The team suspected that a lopsided distribution of child scores alone could create the interaction. The smaller design did not support that idea. The Wald test flagged 4.1% with skewed scores and shared family influences. [C-AUD-06] In a different, larger simulation, synchrony affected the child's underlying score directly. With a skewed questionnaire scale, the test flagged 13.2% even though the underlying interaction was zero.

### Which checks exposed the wrong explanation?

- When the baby's own average RSA changed the symptom link, the average score model credited synchrony in 45.2% of cohorts. Letting the link vary with each person's RSA reduced that to 4.4%. The pattern was real but the explanation was wrong.
- When all families followed the same task rhythm, pairing infants with other mothers still gave a significant interaction in 99.6% of studies using the average score model. The real pairing was unnecessary.
- Shuffling each whole recording to another family's scores flagged 4.0% with no interaction, 4.5% with a hidden interaction, and only 5.5% with true synchrony moderation of -0.15. Each rate used 200 smaller cohorts. Shuffling is exact only when recordings are unrelated to family details in every respect. A weak result tells us little.

### Why did some methods give no answer?

A model can fit one family exactly and keep improving its numerical fit by shrinking the unexplained variation in child scores toward zero. The project set a minimum of 1% of total variation. A solution at that limit, or one nearly tied with it, counts as unusable. [C-AUD-09]

A search from 32 starting points found an unusable best solution of this kind in 68 of 360 smaller cohorts. A single start fell short of the wider search 35 times. The project's usual search fell short once. The single start and the usual search both gave estimates in 270 studies. Their estimates pointed in opposite directions six times. Even 32 starts cannot guarantee the best possible answer.

The average score model has its own limitation. Its uncertainty correction can make intervals too wide with short recordings. In a separate check with 4,000 smaller cohorts per setting, it flagged 1.4% of usable fits with no interaction. Leaving out uncertainty in the first step gave 4.0% but understated uncertainty for large effects. At the proposed size both versions gave 5.2% with no interaction.

### Would the proposed study reach a decision?

The main outcome would come from a second observer. With a score reliability of 0.70, an underlying interaction of -0.15 becomes about -0.13 on that observer's scale. Detection fell to 68.8%. To test -0.15 on the observer's score itself, the simulation set the underlying interaction to about -0.18.

Support for the hypothesis requires a statistically significant interaction in the predicted direction, evidence that the real pairing matters, a result that survives additional controls, and the same direction in mothers' ratings. A confidence interval gives a range of values compatible with the data under the model. A 90% interval entirely between -0.10 and +0.10 counts first as evidence against a practically important effect. The study can also remain undecided.

| Interaction on observer's score | Main test negative and significant | Supported | Refuted | Undecided |
|---|---|---|---|---|
| Zero | 2.0% | 1.6% | 22.4% | 76.0% |
| -0.15 | 82.4% | 70.8% | 0.4% | 28.8% |

Each row uses 250 cohorts with clean measurement. The simulation used 19 family shuffles and one partner swap instead of the planned 999 and 20. It omitted background variables in the main model. The full rule could give higher or lower rates.

These percentages vary by chance. For example, the 70.8% support rate has a simulation standard error of about 2.9 percentage points. Larger runs could narrow that uncertainty. They could not tell us whether real families follow the assumptions, or what would happen during a stress task that the simulation never included.
