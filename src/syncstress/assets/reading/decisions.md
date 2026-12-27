## How did the project change its mind?

The first draft got the direction of the published finding backwards. Reading the full paper corrected it. The reported link between maternal depressive symptoms and later child distress was **weaker** in pairs with greater synchrony during play. [C-LAN-01]

**Respiratory sinus arrhythmia (RSA)** is the variation in heart rate that accompanies breathing. **Synchrony** describes how a mother's and baby's RSA readings change together. The question here is whether the strength of the symptom link changes with synchrony. That change is an **interaction**.

The project used public papers and computer-generated families. Five full reviews by AI models and a follow-up check exposed problems in the analysis. No domain expert has reviewed the project. Here are the choices that most affect how to interpret it.

### Two ideas that failed

**A lopsided questionnaire score would explain the finding.** Many children could score near zero while a few score much higher. The team expected that shape alone to produce a misleading interaction. In simulations of the smaller study, the main test flagged 5.2% of studies with no interaction and 4.1% with skewed scores and shared family influences. That did not support the prediction. [C-AUD-06]

**Swapping mothers would give a fair chance comparison.** The team paired each infant with another mother and compared the original result with the swaps. With no interaction, this test flagged 10.7% of 300 simulated studies, about twice the intended 5%. Real pairs could differ in synchrony even when it played no role in the symptom link. Swapping mothers could erase those differences.

The replacement test keeps each pair's recording intact and shuffles it across families' questionnaire scores. It works as an exact chance comparison only when every feature of a recording is unrelated to the family's scores and missing data. The project still swaps mothers separately to check whether an apparent interaction survives with strangers.

### Why the reliability estimate changed

**Reliability** is the fraction of variation in scores that reflects real differences between pairs. An early model let the infant's average RSA influence the estimate of synchrony. That pushed estimated reliability toward 0.30. The project now keeps these sources of variation separate in the main model and checks what changes when it lets them vary together.

For three minutes of play, the planning estimate is about 0.11. Different readings of the published numbers give 0.05 to 0.28. [C-AUD-03] The paper did not report all the quantities needed to calculate reliability directly. Of 166 pairs, 41 had incomplete heart recordings and only 149 had symptom scores. The simplest simulations assumed complete recordings and symptom scores.

### Why a surprising number can still be possible

**Variance** measures the spread of scores in squared units. The model predicts that differences in synchrony contribute more to the spread of child scores at very low or high maternal symptom levels. [C-AUD-07]

At one high symptom level, that contribution reaches 43.0. The variance across all child scores is only 37.7. An early draft called this impossible. Consider two classrooms. One could have very similar marks while the other has both very high and very low marks. The second class can vary more than both classes combined.

The model's average contribution across symptom levels is 9.6 out of 37.7. The U-shaped spread is a prediction researchers could check. Even if they found it, a hidden factor could produce a similar pattern. In simulations, stronger hidden interactions led the model to credit synchrony more often. Their strength in families is unknown. [C-AUD-08]

### Why a computer can give two answers

The **joint model** estimates each pair’s underlying synchrony at the same time as the link between symptoms and child scores. Researchers call synchrony a latent variable because they cannot measure it directly. Published research suggests this can reduce bias while increasing uncertainty. [C-MEA-03] To find the best fit, a computer starts with guesses and adjusts them. Different starting guesses can lead to different answers.

A reviewer found a more serious problem. The model could fit one family exactly, then keep improving its fit by shrinking unexplained outcome variation toward zero. The project set a minimum of 1% of the total outcome variance. A fit at that limit or effectively tied with one there yields no usable estimate. [C-AUD-09]

- In 68 of 360 simulated studies, even a search from 32 starting points found an unusable best fit of this kind.
- One start fell short of the wider search 35 times. The usual search from several starts fell short once. No finite search guarantees the best fit.
- Moving the limit between 0.1% and 5% changed no result in 120 studies checked. This does not guarantee that the choice is harmless in other data.

The team also tightened checks for calculations that should fail. For example, if every child has the same score, the analysis cannot estimate how variation in that score relates to symptoms. Reporting a number anyway could make an impossible calculation look convincing.

### Why the error bars changed

The proposed analysis first estimates synchrony and then uses that score to study average child outcomes. Its original **standard error**, an estimate of how much the result varies across samples, ignored uncertainty in the first step.

One way to check an interval is to count how often it contains the known answer in simulations. For a 95% interval, the goal is about 95%. With 2,000 pairs, short recordings, and a large interaction of -0.50, the original intervals captured the answer 89.3% of the time. After the correction they reached 95.7% in a check of 300 cohorts.

With only 166 pairs and short recordings, the correction can go too far. For a true interaction of -0.50, the corrected test detected it in 16.6% of usable fits versus 32.9% without correction. The intervals captured the truth 97.1% and 93.1% of the time, respectively. One method was too cautious and the other too confident. The analysis reports both errors. In the proposed larger design, they gave nearly identical answers.

### Why the proposal specifies who rates the child

The project chose an interaction of -0.15 as the smallest worth planning for. It would reduce a symptom link of 0.20 to 0.05 when synchrony is one standard deviation above average. A standard deviation is a unit of spread. Many reported interactions are smaller. [C-INT-05]

The proposal calls for 800 pairs and 30 minutes of usable play. It targets -0.15 on an independent observer's rating. If the same number described the child's underlying difficulties instead, noise in the rating would weaken the measured link. The estimated chance of detection would fall from about 83% to 68%. The revised plan explains why that interpretation would require about 1,055 families.

The team also corrected a decision rule that allowed the same study to count both for and against the hypothesis. A result precise enough to rule out a meaningful effect now takes priority. The simulation tested a shorter rule with 19 shuffles, one swap of mothers, and no background variables in the main model. The plan calls for 999 shuffles, 20 swaps, and those variables. The full rule remains untested.

### Why the project stopped short of a brain prediction

The search found no study directly connecting pair RSA synchrony to child brain scans. [C-NEU-11] Evidence about brain networks, early brain structure, and the difference between heart and brain synchrony gives no clear prediction. [C-NEU-04] [C-NEU-08] [C-NEU-09] Individual connections can also be hard to measure consistently in infants. [C-NEU-06]

Public cohort descriptions leave the availability of relevant recordings open. [C-NEU-12] Even for a group known to have recorded a stress task, the team could not verify whether the same families took part in the play study. [C-SYN-13]

### What can a source check establish?

The project checked 67 quotations and 39 published numbers, including their signs and locations. Earlier reviews counted 69 quotations before two profile entries were removed. The team read only the abstracts for most of the 51 sources. For example, the team could support a modest average RSA association without verifying the final published effect sizes. [C-SYN-07]

The team could not check the original supplementary tables, reproduce the authors' software settings, or compare results on the same recordings. A quotation can match word for word and still be interpreted poorly. The strongest next check would come from researchers who know the measurements and can examine the original data.
