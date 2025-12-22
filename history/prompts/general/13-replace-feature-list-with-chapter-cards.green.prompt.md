---
id: 13
title: Replace FeatureList with Chapter Cards
stage: green
date: 2025-12-21
surface: agent
model: claude-3-5-sonnet
feature: none
branch: main
user: user
command: Remove the items of const FeatureList: FeatureItem[] in index.tsx file and add chapter cards in this section
labels: ["homepage", "chapter-cards", "docusaurus"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files_yaml:
  - book/src/pages/index.tsx
  - book/src/components/ChapterCards/index.tsx
  - book/src/components/ChapterCards/styles.module.css
tests_yaml: []
prompt_text: |-
  Remove the items of const FeatureList: FeatureItem[] in index.tsx file and add chapter cards in this section
response_text: |-
  I have replaced the `HomepageFeatures` with `ChapterCards`.
outcome: The `FeatureList` and `HomepageFeatures` on the Docusaurus homepage have been replaced with a new `ChapterCards` component that displays a list of chapters.
evaluation: The task was completed as requested.
---
