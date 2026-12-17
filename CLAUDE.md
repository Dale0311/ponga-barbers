# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project
Website for Ponga Barbers (Dolores, Capas, Tarlac — in front of Waltermart).
Status: planning stage — no app code yet.

## Source of truth
`business-facts.md` holds all business data (hours, services, prices, staff, location).
Never hardcode these values from memory; read that file, and flag any conflict with it.
Key rule: weekend (Sat–Sun) surcharge of +50 PHP per cut (150→200, 200→250). Closed Mondays.

## Stack
Next.js (App Router), Tailwind CSS, TypeScript.

## Working rules (from the owner of this repo)
1. Ask for permission before any change.
2. Understand the feature fully before doing anything.
3. Challenge assumptions; say so when something is wrong, and correct it.
4. When creating a feature, prefer adding new files. If an existing file must be modified, first explain which file, what will change, and why it is needed — then ask for permission before touching it.
5. Explain things by breaking big topics into small, digestible pieces.
6. Record recurring decisions in `reoccuring-task.md` so they can be reviewed and updated.

## Commands
_To be added once the Next.js project is scaffolded (e.g. `npm run dev`, `npm run build`, `npm run lint`)._

## Architecture
_To be added once the app exists._
