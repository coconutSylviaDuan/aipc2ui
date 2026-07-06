# Project Components Inventory

Auto-generated snapshot of `src/components/`. Used by OpenCode for requirement analysis and asset matching.

## Layout Components

### AppLayout (`src/components/layout/AppLayout.tsx`)
Main application layout wrapper. Handles the overall page structure with sidebar + content area.

### Header (`src/components/layout/Header.tsx`)
Top navigation bar. Props: `title: string`. Displays page title with consistent styling.

### SideNav (`src/components/layout/SideNav.tsx`)
Left sidebar navigation. Props: `navItems: NavItem[]`, `activePath: string`, `onNavigate: (path: string) => void`. Renders navigation links with active state highlighting.

## UI Components

### Breadcrumb (`src/components/ui/Breadcrumb.tsx`)
Breadcrumb navigation trail. Props: `items: { label: string; active?: boolean }[]`.

### Button (`src/components/ui/Button.tsx`)
Generic button component with variant support.

### CodeEditor (`src/components/ui/CodeEditor.tsx`)
Code display panel with syntax highlighting. Props: `code: string`, `onChange?: (code: string) => void`.

### DiffView (`src/components/ui/DiffView.tsx`)
Side-by-side diff comparison view for code changes.

### LoadingSpinner (`src/components/ui/LoadingSpinner.tsx`)
Animated loading indicator. No props — self-contained.

### Modal (`src/components/ui/Modal.tsx`)
Overlay modal dialog. Props: `open: boolean`, `title: string`, `onClose: () => void`, `children: React.ReactNode`.

### StatCard (`src/components/ui/StatCard.tsx`)
Statistics/metrics display card with label and value.

### Tag (`src/components/ui/Tag.tsx`)
Small label/tag component for categorizing items.

### VersionHistory (`src/components/ui/VersionHistory.tsx`)
Version history timeline panel. Props: `versions: VersionItem[]`, `onClose: () => void`, `onNewVersion: () => void`.

## Widget Components

### CanvasNode (`src/components/widgets/CanvasNode.tsx`)
Draggable node for workflow canvas. Props: `type: NodeType`, `title: string`, `description?: string`, `code?: string`, `style?: CSSProperties`.

### ChartBar (`src/components/widgets/ChartBar.tsx`)
Bar chart visualization widget.

### ComponentCard (`src/components/widgets/ComponentCard.tsx`)
Component item card used in sidebar lists. Props: `name: string`.

### ComponentList (`src/components/widgets/ComponentList.tsx`)
List of component cards with search/filter.

### PromptTemplateList (`src/components/widgets/PromptTemplateList.tsx`)
List of saved prompt templates. Props: `templates: Template[]`.

### PushTaskCard (`src/components/widgets/PushTaskCard.tsx`)
Task status card for push/deploy operations.

### VersionTable (`src/components/widgets/VersionTable.tsx`)
Tabular version comparison view.

### WorkflowCanvas (`src/components/widgets/WorkflowCanvas.tsx`)
Interactive workflow diagram canvas with drag-and-drop support.
