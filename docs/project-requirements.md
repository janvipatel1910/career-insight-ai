# Career Insight AI - Project Requirements

## Project Vision

Career Insight AI helps job seekers understand which skills they need to become job-ready for their target role.

The platform analyzes a user's CV, identifies missing skills, calculates a CV score, and generates a personalized learning plan.

---

## Problem Statement

Many job seekers do not know:

* Which skills employers require
* Which skills are missing from their profile
* How job-ready they are
* What they should learn next

---

## Target User

Job Seekers

Examples:

* Students
* Graduates
* Career Changers
* Professionals seeking a new role

---

## Phase 1 Inputs

Required Inputs:

* Name
* CV Upload
* Target Role

Supported Role (MVP):

* Data Analyst

---

## Phase 1 Outputs

* CV Score
* Missing Skills
* Learning Plan

---

## Data Analyst Skills

| Skill    | Weight |
| -------- | ------ |
| SQL      | 30     |
| Excel    | 20     |
| Power BI | 20     |
| Python   | 15     |
| Projects | 15     |

Total = 100

---

## Learning Plan Logic

Instead of only recommending skills, the platform should recommend:

Learn Skill
→ Build Project
→ Add Project to CV
→ Improve Job Readiness

Example:

Missing Skill: Power BI

Learning Plan:

1. Learn Power BI Basics
2. Build Sales Dashboard Project
3. Upload Project to GitHub
4. Add Project to CV

---

## Phase 2 Features

Optional Inputs:

* Experience Level

  * Fresher
  * 1-3 Years
  * 3-5 Years

* Target Country

  * UK
  * India
  * USA

Additional Outputs:

* Job Readiness Prediction
* Career Recommendations
* Feedback System

---

## Success Metrics

* CVs Uploaded
* Users Completing Learning Plans
* Users Improving CV Scores
* Users Reporting Interview Success
* User Feedback Ratings

---

## Workflow

User Uploads CV
↓
CV Skills Extracted
↓
Compare Skills With Role Dataset
↓
Calculate CV Score
↓
Identify Missing Skills
↓
Generate Learning Plan
↓
Display Results
