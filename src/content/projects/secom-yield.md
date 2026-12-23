---
title: Finding what drives failures on a semiconductor line
summary: Exploring SECOM, a public dataset from a real semiconductor production line, to see when units fail and which process signals help explain it.
status: In progress
order: 2
tools: Python, statistical process control
figure: failure-rate
---

## The question

A modern semiconductor line records far more signals than an engineer can watch. When units start failing, which of those signals point to the cause?

## What the failure rate shows

The first six weeks and the rest of the period behave like two different processes.

| Period | Units tested | Failed | Failure rate |
| --- | ---: | ---: | ---: |
| First six weeks | 449 | 58 | 12.9% |
| Remaining eight weeks | 1,118 | 46 | 4.1% |

Only one week crosses the control limit, partly because the early weeks tested few units and so have wide limits. A single average across the whole period hides the shift. The rate also climbs back to 8.9% in the week of September 29, which stays inside the limit but stands out from the weeks around it.

This matters for modeling. If the process changed partway through, a model tested on randomly mixed weeks can look better than it would on future production.

## What makes the data hard

- **Failures are rare.** Only 104 of 1,567 units failed. A model that predicts "pass" every time is right 93% of the time and finds nothing.
- **There are many signals and few failures.** Each unit has 590 measurements, more than five for every failed unit.
- **Many signals carry no information.** 116 of them never change.
- **Every unit has gaps.** No unit has a complete set of measurements, and 28 signals are missing for more than half of the units.

## Where it stands

The exploration above is done. The next step is to select the most useful signals and test a failure model on later weeks than it was trained on.

## Source

M. McCann and A. Johnston, [SECOM dataset](https://doi.org/10.24432/C54305), UCI Machine Learning Repository, 2008. Licensed under CC BY 4.0. The dataset does not name the manufacturer or the signals.
