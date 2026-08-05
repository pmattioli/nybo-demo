# Changelog

All notable changes to this project are documented here.
This project follows [Keep a Changelog](https://keepachangelog.com/).

## [Unreleased]

### Added
- **Task due dates** (`task-due-dates`) — set an optional due date when creating a
  task. Each task shows a compact date chip; overdue tasks (past due and not done)
  are highlighted in red, and a new **Overdue** view in the sidebar lists them with
  a live count. Server accepts and validates `dueDate` (ISO `YYYY-MM-DD` or null) on
  `POST` and `PATCH /api/tasks`.
