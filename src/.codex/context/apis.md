# API Contracts

Available API endpoints for the A2UI platform. These are referenced during requirement analysis to determine which APIs a new page/component needs.

## Market Data APIs

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/market/kline` | K-line/OHLC historical data. Query: `symbol`, `interval` (1m/5m/15m/1h/1d), `limit` |
| GET | `/api/market/quote` | Real-time quote snapshot. Query: `symbols[]` |
| GET | `/api/market/depth` | Order book depth. Query: `symbol`, `levels` (5/10/20) |
| GET | `/api/market/ticks` | Recent tick/trade data. Query: `symbol`, `limit` |

## Trading APIs

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/trade/stockInfo` | Get stock basic info. Query: `code` (6-digit stock code). Returns: name, market, price, change |
| POST | `/api/trade/calcMaxEntrust` | Calculate max order quantity. Body: `{ code, side (buy/sell), price }` |
| POST | `/api/trade/entrustSubmit` | Submit order. Body: `{ code, side, price, quantity }` |
| GET | `/api/trade/positions` | Get current holdings. Query: `code?` (optional filter) |
| GET | `/api/trade/orders` | Get order history. Query: `status?`, `date_from?`, `date_to?` |

## Account APIs

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/account/funds` | Get available funds and buying power |
| GET | `/api/account/risk` | Get risk metrics and limits |

## Asset Registry APIs (External — for Phase 2+)

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/components?business_type=xxx` | List available components by business type |
| GET | `/api/templates?business_type=xxx` | List available templates by business type |
| GET | `/api/contracts?business_type=xxx` | List API contracts by business type |

## Agent APIs (Internal)

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/tasks` | Submit a new agent task. Body: `{ requirement: string }` |
| GET | `/api/tasks/{task_id}/state` | Get current task state and all stage outputs |
| GET | `/api/tasks/{task_id}/spec` | Download generated spec file |
| GET | `/api/tasks/{task_id}/plan` | Download generated plan file |
| GET | `/api/tasks/{task_id}/tasks` | Download generated tasks file |
