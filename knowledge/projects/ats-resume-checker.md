# Project: AI-Powered ATS Resume Score Checker

## Summary
A shipped AI feature on the ITVedant student portal used by **7,000+ active students**. It validates uploaded resumes, calculates an ATS score against target job roles, and automates placement-department readiness.

## Problem
Trainers previously had to manually review thousands of student resumes before forwarding them to the placement department, creating bottlenecks and inconsistent formatting.

## My Role
I built the student-facing upload, validation, and scoring experience in React and integrated the automated LLM scoring and placement-ready formatting workflow.

## How It Works
1. Students upload their resume on the portal; the system validates and parses it against target job roles.
2. **Score 80 or above**: The student automatically becomes eligible to apply for job openings, and the approved resume is formatted for the placement department.
3. **Score below 80**: An LLM suggests specific, actionable changes so the student can fix their resume and re-submit.

## Tech Stack
React, LLM APIs, Python Django, MySQL, Redis.

## Result
Shipped to 7,000+ active students, eliminating manual trainer review and reducing manual verification effort for the placement department.

## What I Would Improve Next
Add role-specific skill gap heatmaps and track before-and-after ATS score improvements across student re-submissions.
