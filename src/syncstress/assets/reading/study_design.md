## How could we tell whether the pair matters?

Suppose we keep a baby's heart recording but replace the mother's recording with one from a different family. Would we still find the same link to the child's later distress? The answer could help distinguish an effect specific to a pair from a response to the same play activity.

This is a proposed study. The project has tested parts of it on computer-generated data only.

### What would the study measure?

**Respiratory sinus arrhythmia (RSA)** is the variation in heart rate that comes with breathing. A mother and her infant form a **dyad**, or pair. For each short period of play, compare the mother's RSA with her own average. How much higher or lower is the baby's RSA as the mother's reading rises by one unit? This rate of change, or **slope**, measures the pair's synchrony.

The design follows families over time.

1. During pregnancy or at enrolment, record maternal history of depression, prenatal symptoms, and family circumstances. Prenatal and later symptoms may relate to child development in different ways. [C-NEU-02]
2. At 6 months, measure maternal symptoms with the Edinburgh Postnatal Depression Scale. A symptom score alone cannot establish a diagnosis. Record both hearts, breathing, and movement during rest without interaction, play, mild stress, and reunion.
3. Repeat the recording within two weeks. This lets us ask whether pairs with high scores on one day still score high on another.
4. At 24 months, ask an independent observer to rate the child's **internalizing problems**, such as withdrawal and anxiety. Collect the mother's rating separately and measure her current symptoms.

The analysis would account for other measured factors called **covariates**. These include family background, infant age, sex, tendency to show distress, antidepressant use, feeding, and sleep state. The team would choose them before looking at outcomes.

### What does the main hypothesis predict?

Lan and colleagues found a small positive association between maternal symptoms and child difficulties. It weakened as play synchrony rose. [C-LAN-08] [C-LAN-01] The proposed hypothesis, **H1**, predicts this pattern depends on the actual pair.

An **interaction** describes how much the symptom slope changes with synchrony. A **standard deviation (SD)** measures how spread out a score is. The study uses SDs to put different measures on a common scale.

Imagine a one SD increase in symptoms goes with a 0.20 SD increase in child scores at average synchrony. At one SD above average synchrony, the increase is only 0.05. The interaction is 0.05 minus 0.20, or **-0.15**. The project chose this as the smallest effect worth planning for on the independent observer's score. Many published interactions are smaller. [C-INT-05]

Even a clear interaction would leave two questions unanswered. Would changing synchrony change a child's outcome? Is the pair helping each other regulate distress? Observing families cannot establish either claim. [C-CAU-01] Prediction is a separate question too. In simulations, adding three minutes of synchrony data did little to improve predictions for new families.

### Five competing explanations

**A1. Short recordings and a hidden influence.** The original study used up to twelve 15-second readings. [C-LAN-02] The project estimates a reliability of 0.11 for planning, with a range of 0.05 to 0.28. At 0.11, only 11% of the variation in scores reflects real differences between pairs. [C-AUD-03] When estimates are uncertain, only very large ones may cross the threshold for statistical significance. Some even point the wrong way. [C-AUD-04] [C-INT-06]

The original type of model uses both the average child score and how widely scores vary at each symptom level. Another factor could produce the same pattern of spread. [C-AUD-07] [C-AUD-08] Compare that model with one that uses only changes in the average. Try several starting values because the computer can find competing solutions. [C-AUD-09]

**A2. One person's response explains the result.** Even strangers' recordings can look synchronized. [C-MEA-04] Movement and speaking affect RSA. [C-MEA-07] [C-MEA-08] Both people might move when a toy appears. [C-MEA-09] Repeat the analysis after accounting for breathing and movement. Compare 15-second and 30-second periods for mothers. The evidence cited for short periods concerns infants, while a published adult method used 30 seconds. [C-LAN-12] [C-MEA-05] [C-MEA-06]

Check a period without interaction too. In another sample, several associations varied with synchrony during that period. For child internalizing, the direction reversed compared with play. [C-SYN-02] [C-SYN-17]

**A3. The task changes the direction.** Compare play and stress in the same pairs. A weaker symptom link during play and a stronger link under stress could both be real. Studies of conflict, parenting, and anxiety suggest reasons to test this possibility. [C-SYN-03] [C-SYN-04] [C-SYN-05] [C-SYN-08] [C-LAN-10] The simulation covered play only.

**A4. Families differ in other ways.** A **confounder** is a factor that influences both sides of an association. Shared genetic risk, adversity, and persistent maternal symptoms could connect the scores. Environmental pathways also have support. [C-CON-04] [C-CON-05] [C-CON-06] [C-CON-07] Infant temperament could shape play as well as later distress. The original study found no clear link with infant distress and could not rule out reverse direction. [C-LAN-09] [C-LAN-11]

Mothers supplied both scores in the original study. [C-LAN-07] Results can depend on who rates the child, though researchers disagree about how much bias this introduces. [C-CON-01] [C-CON-02] [C-CON-03] [C-INT-07] Compare observers. Also try the other parent's symptoms as a **negative control**, a comparison that shares family circumstances but should have a weaker link through this particular pair. That assumption could fail. [C-CAU-02]

**A5. The questionnaire changes the pattern.** A score cannot fall below zero. Near that limit, one group has less room to improve. Try a different scoring scale and let the model fit curves as well as straight lines. [C-INT-02] [C-INT-03] The simulation gave little support to the idea that a lopsided score distribution alone explained the original result. [C-AUD-06]

### Why shuffle families and also swap mothers?

- **Shuffle whole recordings.** Keep each pair together but assign its recording to another family's questionnaire scores. Does the real assignment stand out among 999 shuffles? This comparison is exact only if family details, including missing data, are unrelated to every aspect of the recording. Studies disagree about whether symptoms relate to synchrony itself. [C-LAN-09] [C-SYN-12] [C-SYN-18]
- **Swap mothers.** Keep each infant's recording and family outcomes together. Pair the infant with another mother's recording. Repeat 20 times. If the same interaction keeps appearing, it may reflect the task or one person's physiology.

These checks reuse the same data. Agreement is more persuasive when the tests have different sources of bias. [C-CAU-03]

### How would we decide?

The study needs at least 80% **power**, the chance of detecting -0.15 if it exists. A **confidence interval** is a range around an estimate. A well-calibrated 95% procedure captures the true value in about 95% of repeated studies.

First check whether the entire 90% interval lies between -0.10 and +0.10. If so, the team would count H1 as refuted for practical purposes, even if a tiny interaction was detectable. Otherwise, support requires all four results.

1. The independent observer's result is negative, with a 95% interval below zero. The analysis uses average outcomes and includes uncertainty in estimating synchrony.
2. The real families stand out at the 5% cutoff, meaning no more than about one in 20 shuffled results is as extreme. Swapping mothers yields no more significant results than expected by chance. If reliability falls below 0.01 after a swap, too little signal remains to test. That outcome passes the check. A failed calculation cannot pass.
3. The interval stays below zero after allowing the symptom link to vary with each person's average RSA and the infant's tendency to show distress. The model multiplies symptoms by each of these measures. This is a partial adjustment because it omits their products with synchrony. [C-INT-01]
4. The mother's rating gives the same negative direction.

All other outcomes are inconclusive. The simulation used fewer shuffles and swaps and omitted covariates in the primary model. Its results cannot tell us how often the full rule will pass.

### Who might be missing?

Of the original 166 pairs, 17 lacked a maternal symptom score and only 115 returned at 24 months. [C-LAN-03] If families with greater difficulties were less likely to return, the remaining families could give a misleading result. The proposed study would repeat the analysis assuming missing child scores differed by 0.2 or 0.5 SD. It would also check how much the answer changes when crying or movement interrupts a recording.
