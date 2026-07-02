# Bloom LifeOS

Version: 1.0

Document Type: Architecture

Status: Active

---

# Architecture Goal

Bloom LifeOS must be built as a scalable, maintainable and modular application.

The project should support future growth across:

- Web
- Mobile
- Desktop
- Cloud
- AI

---

# Core Architecture Style

Bloom LifeOS uses a hybrid architecture:

- Component-based architecture
- Feature-based organization
- Reusable UI system
- Central routing
- Clear separation of concerns

---

# Current Folder Structure

src/

- components/
- pages/
- routes/
- hooks/
- context/
- data/
- utils/
- styles/
- assets/

---

# Components Strategy

Reusable UI components belong in:

components/ui/

Examples:

- Card
- Button
- StatCard
- ProgressCard
- Input
- Modal

Layout components belong in:

components/layout/

Examples:

- Header
- BottomNav
- Sidebar

---

# Pages Strategy

Every major screen should have its own page inside:

pages/

Examples:

- Dashboard
- Quran
- Prayer
- Tasks
- Water
- Settings

---

# Routing Strategy

Routing is handled through:

routes/AppRouter.jsx

Every major feature should eventually have its own route.

---

# State Management

Current phase:

- React useState
- Local component state

Future phase:

- Context API
- Local Storage
- Cloud database
- AI-driven personalization

---

# Feature Strategy

Large modules should eventually move into:

features/

Example:

features/quran/
features/prayer/
features/water/
features/tasks/
features/jojo/

Each feature can contain:

- components
- hooks
- data
- services
- utils

---

# Naming Rules

Use clear English names.

Examples:

- Dashboard.jsx
- QuranPage.jsx
- WaterTracker.jsx
- ProgressCard.jsx

Avoid unclear names.

---

# Scalability Rules

- Do not put everything inside Dashboard.
- Do not create huge files.
- Split complex features.
- Reuse shared components.
- Keep UI and logic separated when possible.

---

# Technical Principles

- Simple first.
- Scale gradually.
- Avoid over-engineering.
- Keep the project easy to understand.
- Every file must have a clear purpose.
