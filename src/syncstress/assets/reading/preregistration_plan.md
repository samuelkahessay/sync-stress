## What would make a new study worth running?

Before recruiting 800 families, try measuring the same 60 pairs twice. If a short recording gives very different scores on different days, researchers need to know why before using one visit to study children's development.

This is a **proposal**. Preregistration means recording the question, analysis, and decision rules before seeing the results. No stage here has used real family data. The project assumes no access to recordings, funding, or scanners.

### Stage 0. Check existing recordings

**Respiratory sinus arrhythmia (RSA)** measures how heart rate varies with breathing. **Synchrony** describes how a baby's RSA changes as the mother's rises and falls during play.

Two studies found that maternal depressive symptoms were less strongly linked to later child distress in pairs with higher play synchrony. [C-LAN-01] [C-SYN-01] This change in the strength of a link is an **interaction**. The proposal asks whether the interaction depends on the particular mother and infant.

Researchers who hold suitable recordings could run the following checks locally.

- Estimate how much variation in the synchrony scores reflects real differences between pairs. This fraction is the score's **reliability**.
- Compare a direct score for each pair with an analysis that corrects for measurement noise and looks at average child scores. Also fit a model that uses the spread of child scores. Try several starting values and flag solutions with almost no unexplained variation. [C-AUD-09]
- Shuffle whole recordings across families. Then try a different check by matching babies to other mothers' recordings. A pattern that persists after swapping mothers calls the role of the pair into question.
- Test whether the result survives after allowing the symptom link to vary with each person's own RSA and the infant's tendency to show distress. Try different questionnaire scales and allow curved relationships.

The project's analysis would retain heart recordings from the 17 original pairs missing maternal symptom scores. It would leave them out of the child outcome model. The original authors handled missing data differently.

A negative interaction that survives these checks would justify further study. If only the model that uses spread detects it, investigate why the spread changes. If reliability is below 0.30 and the checks are inconclusive, focus on measurement. A small study can miss a real interaction.

### Stage 1. Try another sample

An independent study had play recordings for 129 pairs, with five minutes per task and a different way of estimating RSA. [C-SYN-14] [C-SYN-15] Repeat the checks there. Pay particular attention to the period without interaction, which gave the opposite direction for the same child outcome. [C-SYN-17]

The original research group also recorded a mild stress task. Researchers could compare play with stress if the same families took part. The overlap remains unknown. [C-SYN-13]

### Stage 2. Separate measurement noise from real change

A limited search found no direct estimate of how stable a pair's synchrony is across visits. [C-NOV-01] Invite about 60 pairs when infants are 6 months old. Repeat the visit one to two weeks later. Record both hearts, both people's movement, and the mother's breathing during rest, play, mild stress, and reunion. Aim for at least 15 usable minutes of play per visit.

**Reliability within a visit** asks how closely the score reflects the pair's underlying synchrony that day. Compare halves of the recording and estimate measurement noise. **Stability across visits** asks whether the same pairs still rank high after accounting for that noise.

Suppose each 15-minute score has reliability 0.43. Even if true synchrony never changes, the correlation between the two measured scores could be only 0.43. A correlation near 0.4 would therefore be compatible with perfect stability.

Reconsider a study based on one visit if families cannot tolerate a recording long enough to reach 0.50 reliability. Do the same if the uncertainty interval for true stability lies entirely below 0.50. With 60 pairs a correlation of 0.50 has uncertainty of roughly 0.20 in either direction. Correcting for noise adds uncertainty. Simulate the design before recruiting.

### Stage 3. Plan for the right outcome

The main outcome is an independent observer's rating of child distress at 24 months. The mother rates the child separately. The target interaction is **-0.15 on the observer's score**. The study uses standard deviations, units that describe how spread out scores are. If the symptom link is 0.20 at average synchrony, it falls to 0.05 for pairs one unit above average.

**Power** is the chance of detecting an effect if it exists. The table estimates the sample needed for 80% power at -0.15, assuming 25% of families miss follow-up.

| Usable play | Estimated reliability | Pairs with outcomes | Pairs to enrol |
|---|---|---|---|
| 3 minutes | 0.11 | 2,946 | 3,928 |
| 10 minutes | 0.33 | 1,019 | 1,359 |
| 20 minutes | 0.50 | 667 | 890 |
| 30 minutes | 0.61 | 554 | 739 |
| 45 minutes | 0.70 | 480 | 640 |

The proposal allows a margin with 800 pairs and 30 minutes of play. These calculations assume independent 15-second readings, a symptom score measured without error, and a symptom link of 0.20. In nine comparisons the formula overestimated simulated power by up to 10 percentage points. Use Stage 2 results to revise the plan.

The scale matters. Suppose -0.15 describes the child's underlying difficulties. An observer's rating with reliability 0.70 would show about -0.125. Estimated power with 800 pairs falls from about 83% to 68%. Reaching 80% would now require 791 outcomes, or about 1,055 families enrolled.

### Decide before seeing the data

Use one two-sided test of the play interaction at the 5% significance level. This test checks for both negative and positive interactions. Use average outcomes, include the planned background variables, and account for uncertainty in estimating synchrony. Run the analysis on simulated data at the actual sample size and fix the code before examining outcomes.

A confidence interval gives a range of values compatible with the data under the model. First, if the whole 90% interval falls between -0.10 and +0.10, count the hypothesis as refuted for practical purposes. Otherwise require all four conditions for support.

1. The independent observer's interaction has a 95% interval entirely below zero.
2. The real families stand out among 999 shuffles at the 5% cutoff. In 20 swaps of mothers, significant results occur no more often than chance allows. A swap that leaves a score with reliability below 0.01 passes because too little signal remains to test. A failed calculation cannot pass.
3. The 95% interval remains below zero after allowing the symptom link to vary with both people's average RSA and the baby's tendency to show distress.
4. The mother's rating gives a negative interaction too.

Otherwise, report an inconclusive result. Use play versus stress, rest without interaction, and the other parent's symptoms as secondary checks. The plan cannot rule out shared family influences or guarantee that results apply to other populations.

### Stage 4. Consider one exploratory brain measure

Only if Stage 3 supports the hypothesis would the team explore a connection between the amygdala and the prefrontal cortex. Earlier studies suggest this broad area but do not identify one shared connection. [C-NEU-03] [C-NEU-05] The search found no direct evidence for a specific prediction about synchrony and brain scans. [C-NEU-11]

Individual connections can be difficult to measure reliably in infants. One study found no clear network link at age 2, and large studies suggest small brain and behaviour associations. [C-NEU-06] [C-NEU-04] [C-NEU-07] Choose the measure in advance and report its reliability, estimated association, and uncertainty. A larger test would likely require several research sites.
