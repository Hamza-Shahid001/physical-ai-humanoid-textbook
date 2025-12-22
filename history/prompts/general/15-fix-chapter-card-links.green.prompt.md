---
id: 15
title: Fix Chapter Card Links
stage: green
date: 2025-12-21
surface: agent
model: claude-3-5-sonnet
feature: none
branch: main
user: user
command: The chapter cards should redirect it to relevant chapter
labels: ["homepage", "chapter-cards", "links", "bug"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files_yaml:
  - book/src/components/ChapterCards/index.tsx
tests_yaml: []
prompt_text: |-
  The chapter cards should redirect it to relevant chapter
response_text: |-
  The chapter card links have been updated to be dynamically generated from `sidebars.ts`.
outcome: The chapter cards on the Docusaurus homepage now correctly redirect to their respective chapters by dynamically generating the links from the sidebar configuration.
evaluation: The task was completed as requested.
---
