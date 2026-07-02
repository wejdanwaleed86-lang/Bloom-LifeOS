# Bloom LifeOS

Version: 1.0

Document Type: Project Rules

Status: Active

---

# Purpose

This document defines the engineering, design and development standards for Bloom LifeOS.

Every contributor should follow these rules to maintain consistency, quality and scalability.

---

# Product Standard

Bloom LifeOS is built as a premium digital product.

Every feature should feel polished, intentional and calm.

Nothing should be added simply because it is possible.

Every feature must create value.

---

# Development Philosophy

Always prioritize:

- Quality over speed
- Simplicity over complexity
- Consistency over creativity
- Long-term maintainability
- User experience first

---

# Coding Standards

- Write clean code.
- Keep components small.
- Avoid duplicated logic.
- Prefer reusable components.
- Use meaningful names.
- Keep files organized.
- Refactor when necessary.
- Never leave dead code.

---

# Git Workflow

Every completed task follows this order:

1. Build
2. Test
3. Review
4. Commit
5. Push

Commit messages should be short and meaningful.

Example:

```
feat: add water counter

fix: improve dashboard layout

refactor: simplify card component
```

---

# UI Rules

Every screen must be:

- Elegant
- Premium
- Calm
- Minimal
- Responsive
- Accessible

Avoid visual clutter.

Whitespace is part of the design.

---

# Design Principles

Every design decision should answer:

Why does this exist?

If there is no clear answer, do not build it.

---

# Component Rules

Components should have one responsibility.

If a component becomes too large, split it.

Reusable components belong inside:

components/

Feature-specific components belong inside:

features/

---

# Performance Rules

Avoid unnecessary renders.

Keep components lightweight.

Optimize only when necessary.

Readability comes before micro-optimizations.

---

# Documentation Rules

Important decisions must be documented.

Every new architecture decision should be written before implementation.

---

# Definition of Done

A task is complete only if:

- Feature works correctly.
- UI matches the design language.
- No console errors.
- Responsive layout verified.
- Code reviewed.
- Documentation updated.
- Commit created.
- Changes pushed to GitHub.

---

# Bloom Principles

Bloom LifeOS should always make the user feel:

- Calm
- Focused
- Organized
- Encouraged
- In control

If a feature increases stress or confusion, redesign it.
