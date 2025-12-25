# My Advent of CALM Journey

This repository tracks my 24-day journey learning the Common Architecture Language Model (CALM).

## Progress

- [x] Day 1: Install CALM CLI and Initialize Repository
- [x] Day 2: Create Your First Node
- [x] Day 3: Connect Nodes with Relationships
- [x] Day 4: Install the CALM VSCode Extension
- [x] Day 5: Add Interfaces to Your Nodes
- [x] Day 6: Document with Metadata
- [x] Day 7: Build a Complete E-Commerce Microservice Architecture
- [x] Day 8: Add Controls for Non-Functional Requirements
- [x] Day 9: Model a Business Flow
- [x] Day 10: Link to an ADR
- [x] Day 11: Share Your Architecture with a Documentation Website
- [x] Day 12: Custom Documentation with CALM Widgets
- [x] Day 13: Custom Documentation with Handlebars Templates
- [x] Day 14: Use CALM as Your Expert Architecture Advisor
- [x] Day 15: Use CALM as Your Expert Operations Advisor
- [x] Day 16: Generate Operations Documentation with Docify
- [x] Day 17: Introduction to CALM Patterns
- [x] Day 18: Using Standards for Your Organization
- [x] Day 19: Enforcing Standards with Patterns
- [x] Day 20: Multi-Pattern Validation for Complete Compliance
- [x] Day 21: The Platform Team Challenge - Enterprise Architect
- [x] Day 22: The Platform Team Challenge - Product Developer
- [x] Day 23: The Platform Team Challenge - Security SME (Approved)
- [x] Day 24: Congratulations - You've Completed Advent of CALM!

## Architectures

This directory will contain CALM architecture files documenting systems.

## Tools

- CALM CLI (installed Day 1): generation, validation, templates. Examples: `calm validate -a architectures/my-first-architecture.json`, `calm generate -p patterns/... -o architectures/...`
- CALM VSCode Extension (installed Day 4): visualization, tree navigation, live preview. Marketplace: https://marketplace.visualstudio.com/items?itemName=FINOS.calm-vscode-plugin. Preview shortcut: `Ctrl+Shift+C` / `Cmd+Shift+C`.
- Together: use CLI for validation and automation, extension for authoring and visual feedback.

## Patterns

This directory will contain CALM patterns for architectural governance.

## Multi-Pattern Validation

Structural patterns enforce required components, while standards patterns enforce required properties. Validating an architecture against both keeps patterns simple and reusable while still achieving full compliance.

## Docs

Generated documentation from CALM models.
Controls guide: `docs/controls-guide.md`.
Flows guide: `docs/flows-guide.md`.
ADRs: `docs/adr/0001-use-message-queue-for-async-processing.md`, `docs/adr/0002-use-oauth2-for-api-authentication.md`, `docs/adr/003-async-notification-processing.md`.
Docify site: `docs/generated/ecommerce-docs/`.
Widgets template: `docs/architecture-summary.md`.
Handlebars templates: `templates/node-inventory.md`, `templates/relationship-details.md`.
Resilience improvements: `docs/architecture-improvements.md`.
Incident report: `docs/load-balancer-incident-report.md`.
Ops docs: `docs/ops/service-runbooks.md`, `docs/ops/oncall-reference.md`, `docs/ops/flow-support-guide.md`.
Pattern: `patterns/web-app-pattern.json`, generated example `architectures/generated-webapp.json`.
Standards: `standards/company-node-standard.json`, `standards/company-relationship-standard.json`.
Standards + patterns for Acme: `standards/acme-node-standard.json`, `standards/acme-relationship-standard.json`, `patterns/notification-service-pattern.json`, `patterns/acme-base-pattern.json`, `docs/acme-governance.md`.
Notification service docs: `architectures/notification-service.json`, `docs/notification-service/`, `docs/security-review-notification-service.md`.
URL mapping: `url-mapping.json`.
