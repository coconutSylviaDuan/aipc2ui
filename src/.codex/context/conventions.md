# Engineering Conventions

## File Organization

```
src/
├── components/
│   ├── layout/        # Shell components (Header, SideNav, AppLayout)
│   ├── ui/            # Reusable UI primitives (Button, Modal, Tag, etc.)
│   └── widgets/       # Domain-specific composite widgets (ChartBar, WorkflowCanvas, etc.)
├── pages/
│   └── <page-name>/   # One folder per route, contains page + page-specific sub-components
├── hooks/             # Custom React hooks (useAuth, useVersionHistory)
├── stores/            # Zustand stores (one file per domain)
├── types/             # TypeScript type definitions (one file per domain)
├── utils/             # Pure utility functions
└── services/          # API/WebSocket clients
```

## Naming Conventions

- **Components**: PascalCase files (e.g., `CodeEditor.tsx`)
- **Hooks**: camelCase, prefixed with `use` (e.g., `useAuth.ts`)
- **Types**: PascalCase interfaces, domain-prefixed files (e.g., `component.ts`, `workflow.ts`)
- **Utilities**: camelCase, verb-noun pattern (e.g., `formatDate`, `parseApiResponse`)

## Tailwind Class Ordering

Follow this order for consistency:
1. Layout: `flex`, `grid`, `col-span-*`, `absolute`, `relative`
2. Sizing: `w-*`, `h-*`, `min-h-*`, `max-w-*`
3. Spacing: `p-*`, `m-*`, `gap-*`, `space-y-*`
4. Colors: `bg-*`, `text-*`, `border-*`
5. Borders: `border`, `rounded-*`, `border-*`
6. Typography: `text-[*]`, `font-bold`, `uppercase`, `leading-*`
7. Effects: `shadow-*`, `hover:*`, `transition-*`, `overflow-*`

## Component Patterns

```tsx
import React from "react";

interface ComponentNameProps {
  title: string;
  onAction?: () => void;
}

const ComponentName: React.FC<ComponentNameProps> = ({ title, onAction }) => {
  return (
    <div className="bg-white border border-outline-variant rounded p-gutter">
      <span className="text-[11px] font-bold uppercase">{title}</span>
      {onAction && (
        <button onClick={onAction} className="text-secondary text-[10px] font-bold hover:underline">
          Action
        </button>
      )}
    </div>
  );
};

export default ComponentName;
```

## Import Order

```tsx
// 1. React
import React, { useState } from "react";

// 2. Third-party libraries
import { useNavigate } from "react-router-dom";

// 3. Project layout/components
import Header from "../../components/layout/Header";

// 4. Project UI components
import Modal from "../../components/ui/Modal";

// 5. Project hooks/utils
import { useAuth } from "../../hooks/useAuth";
```

## Anti-Patterns to Avoid

- Do NOT use inline `style={{}}` objects — prefer Tailwind classes
- Do NOT create CSS/SCSS files — Tailwind only
- Do NOT use class-based components — functional components only
- Do NOT use `any` type — define proper interfaces
- Do NOT put business logic in components — extract to hooks/utils
- Do NOT modify `src/components/layout/` without explicit approval
- Do NOT modify routing configuration in `App.tsx` without explicit approval
