# Hard Constraints

These constraints MUST be followed during all stages of the Agent workflow. Violating any of these will cause the generated plan/code to be rejected at the review gate.

## Prohibited Modifications

1. **Public Layout Components** — Do NOT modify files under `src/components/layout/`. These are shared infrastructure used by all pages. Modifications to Header, SideNav, or AppLayout could break the entire application.

2. **Core Routing Configuration** — Do NOT modify `App.tsx` routing logic (routes, navItems array, MemoryRouter configuration). New pages must fit within the existing route structure.

3. **Database Schema** — Do NOT create, alter, or drop database tables. This is a frontend-only project. Any data persistence must go through existing API endpoints.

## Required Behaviors

4. **API Mocking** — When a required API endpoint does not exist (returns 404 or is not listed in `context/apis.md`), generate mock data with a clear `// TODO: Replace with real API` comment. Never assume an API exists.

5. **Component Reuse First** — Before creating a new component, check if an existing component in `context/components.md` can be reused or extended. Prefer extension over creation.

6. **Tailwind Only** — All styling must use Tailwind utility classes. No CSS files, no inline styles, no CSS-in-JS. The project has a strict "Tailwind only" policy.

## State Management Rules

7. **New State** — New global state goes in `src/stores/` using Zustand. Component-local state uses `useState`. No Redux, no React Context for shared state.

8. **API Calls** — All external API calls go through `src/services/`. Components do NOT call `fetch()` or `new WebSocket()` directly.

## Error Handling

9. **Graceful Degradation** — Components must handle loading, empty, and error states. Never render a blank white screen.
10. **WebSocket Disconnect** — UI must survive WebSocket disconnection. Show connection status indicator, allow reconnection, cache last known state.
