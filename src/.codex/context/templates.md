# Project Templates Inventory

Available page templates in the project. Templates define layout structure for specific page types.

## Template Types

### Stock Detail Template
- **Layout**: Left sidebar (70%) + right panel (30%)
- **Typical Components**: K-line chart, quote panel, order book, trade form
- **Business Type**: EFICC
- **Page Structure**: 12-column grid, main chart area (col-span-8) + side panels (col-span-4)

### Market Overview Template
- **Layout**: Top summary bar + grid of widgets
- **Typical Components**: Market index cards, sector heatmap, top movers list
- **Business Type**: EFICC
- **Page Structure**: Full-width summary row + 3-column widget grid

### Trading Desk Template
- **Layout**: Multi-pane resizable layout
- **Typical Components**: Order entry, position monitor, execution log, P&L chart
- **Business Type**: 道合
- **Page Structure**: Custom grid with draggable panels

### AI Analysis Template
- **Layout**: Prompt input area + result display
- **Typical Components**: Prompt editor, AI response panel, confidence indicator
- **Business Type**: 通用
- **Page Structure**: Split view (input top, output bottom)

## Template Conventions

- Templates use Tailwind's 12-column grid system
- All templates have responsive breakpoints (lg/md/sm)
- Color scheme: `surface-container-low` background, `white` cards, `outline-variant` borders
- Spacing scale: `p-gutter` (16px) for sections, `p-md` (12px) for cards, `p-sm` (8px) for compact elements
- Font scale: `text-[10px]` labels, `text-[12px]` body, `text-[14px]` headings, `text-base` inputs
