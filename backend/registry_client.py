from __future__ import annotations

import asyncio
from typing import Any


COMMON_ASSET_INDEX: dict[str, Any] = {
    "components": [
        {
            "id": "eficc-buy-order-panel",
            "name": "BuyOrderPanel",
            "display_name": "Buy order panel",
            "business_type": "EFICC",
            "asset_type": "component",
            "description": (
                "Supports symbol input, name display, order type, price, quantity, "
                "available cash, quick position ratios, buy submit, and level-2 order book."
            ),
            "capabilities": [
                "symbolInput",
                "nameDisplay",
                "orderType",
                "priceInput",
                "quantityInput",
                "availableCash",
                "cashShortcut",
                "buySubmit",
                "level2OrderBook",
            ],
            "tags": ["trade", "buy", "order", "order-book", "eficc"],
        },
        {
            "id": "eficc-kline-market-chart",
            "name": "KlineMarketChart",
            "display_name": "K-line market chart",
            "business_type": "EFICC",
            "asset_type": "component",
            "description": (
                "Supports symbol/name display, intraday/day-K switching, price trend, "
                "moving averages, volume, and change percent axis."
            ),
            "capabilities": [
                "symbolDisplay",
                "intraday",
                "dailyKline",
                "priceTrend",
                "movingAverage",
                "volume",
                "changePercentAxis",
            ],
            "tags": ["market", "kline", "intraday", "chart", "eficc"],
        },
        {
            "id": "daohe-order-ticket",
            "name": "DaoheOrderTicket",
            "display_name": "Daohe order ticket",
            "business_type": "Daohe",
            "asset_type": "component",
            "description": "Generic Daohe order ticket, not optimized for EFICC market trading pages.",
            "capabilities": ["orderSubmit", "form"],
            "tags": ["daohe", "order"],
        },
    ],
    "templates": [
        {
            "id": "eficc-trade-market-layout",
            "name": "TradeMarketLayout",
            "display_name": "Trade and market left-right layout",
            "business_type": "EFICC",
            "asset_type": "template",
            "description": "Left order panel and right market chart layout for EFICC trading workbench pages.",
            "slots": [
                {"name": "orderPanel", "recommended_component_ids": ["eficc-buy-order-panel"]},
                {"name": "marketChart", "recommended_component_ids": ["eficc-kline-market-chart"]},
            ],
            "tags": ["layout", "trade", "market", "eficc"],
        }
    ],
}


ASSET_DETAILS: dict[str, dict[str, Any]] = {
    "eficc-buy-order-panel": {
        "id": "eficc-buy-order-panel",
        "name": "BuyOrderPanel",
        "display_name": "Buy order panel",
        "asset_type": "component",
        "business_type": "EFICC",
        "import_path": "@/components/trade/BuyOrderPanel",
        "props_schema": {
            "symbol": "string",
            "accountId": "string",
            "defaultOrderType": "LIMIT | MARKET",
            "onSymbolChange": "(symbol: string) => void",
            "onSubmit": "(payload: BuyOrderPayload) => Promise<void> | void",
        },
        "api_dependencies": ["api-symbol-search", "api-order-book", "api-available-cash", "api-buy-submit"],
        "function_scope": [
            "symbol input",
            "name display",
            "order type",
            "price input",
            "quantity input",
            "available cash",
            "quick position ratios",
            "buy submit",
            "five-level order book",
        ],
        "usage_example": "<BuyOrderPanel symbol={symbol} accountId={accountId} onSymbolChange={setSymbol} />",
        "limitations": [
            "Covers buy-side orders only.",
            "Does not own the right-side market chart.",
        ],
    },
    "eficc-kline-market-chart": {
        "id": "eficc-kline-market-chart",
        "name": "KlineMarketChart",
        "display_name": "K-line market chart",
        "asset_type": "component",
        "business_type": "EFICC",
        "import_path": "@/components/market/KlineMarketChart",
        "props_schema": {
            "symbol": "string",
            "market": "SH | SZ",
            "period": "1m | day",
            "showVolume": "boolean",
            "showMA": "boolean",
            "onPeriodChange": "(period: '1m' | 'day') => void",
        },
        "api_dependencies": ["api-kline"],
        "function_scope": [
            "symbol/name display",
            "intraday/day-K switch",
            "price trend",
            "moving average",
            "volume",
            "change percent axis",
        ],
        "usage_example": '<KlineMarketChart symbol={symbol} market="SZ" period={period} showVolume showMA />',
        "limitations": [
            "Does not submit trades.",
            "Does not manage account state.",
        ],
    },
    "eficc-trade-market-layout": {
        "id": "eficc-trade-market-layout",
        "name": "TradeMarketLayout",
        "display_name": "Trade and market left-right layout",
        "asset_type": "template",
        "business_type": "EFICC",
        "import_path": "@registry/templates/eficc-trade-market-layout",
        "layout": {
            "direction": "horizontal",
            "left_width": 436,
            "right_flex": 1,
            "slots": [
                {"name": "orderPanel", "component_ids": ["eficc-buy-order-panel"]},
                {"name": "marketChart", "component_ids": ["eficc-kline-market-chart"]},
            ],
        },
        "api_dependencies": [
            "api-symbol-search",
            "api-order-book",
            "api-available-cash",
            "api-kline",
            "api-buy-submit",
        ],
        "state_bindings": [
            {
                "state": "symbol",
                "owner": "template",
                "passed_to": [
                    {"component_id": "eficc-buy-order-panel", "prop": "symbol"},
                    {"component_id": "eficc-kline-market-chart", "prop": "symbol"},
                ],
                "updated_by": [{"component_id": "eficc-buy-order-panel", "event": "onSymbolChange"}],
            },
            {
                "state": "period",
                "owner": "template",
                "passed_to": [{"component_id": "eficc-kline-market-chart", "prop": "period"}],
                "updated_by": [{"component_id": "eficc-kline-market-chart", "event": "onPeriodChange"}],
            },
            {
                "state": "accountId",
                "owner": "template",
                "passed_to": [{"component_id": "eficc-buy-order-panel", "prop": "accountId"}],
            },
        ],
        "limitations": [
            "Template asset describes layout and wiring only; final page generation belongs to a later implementation stage."
        ],
    },
}


BUSINESS_APIS: dict[str, list[dict[str, Any]]] = {
    "EFICC": [
        {
            "id": "api-symbol-search",
            "endpoint": "/api/market/symbol/search",
            "method": "GET",
            "purpose": "Lookup symbol name, market, and latest price by keyword.",
            "request_schema": {"keyword": "string"},
            "response_schema": {"symbol": "string", "name": "string", "market": "SH | SZ", "lastPrice": "number"},
        },
        {
            "id": "api-order-book",
            "endpoint": "/api/market/order-book",
            "method": "GET",
            "purpose": "Fetch five-level bid/ask order book.",
            "request_schema": {"symbol": "string"},
            "response_schema": {"asks": "OrderBookLevel[]", "bids": "OrderBookLevel[]"},
        },
        {
            "id": "api-kline",
            "endpoint": "/api/market/kline",
            "method": "GET",
            "purpose": "Fetch intraday or day-K market series.",
            "request_schema": {"symbol": "string", "period": "1m | day"},
            "response_schema": {"points": "KlinePoint[]"},
        },
        {
            "id": "api-available-cash",
            "endpoint": "/api/trade/account/available-cash",
            "method": "GET",
            "purpose": "Query account available cash and buyable quantity for the selected symbol.",
            "request_schema": {"accountId": "string", "symbol": "string", "price": "number"},
            "response_schema": {
                "accountId": "string",
                "symbol": "string",
                "currency": "CNY",
                "availableCash": "number",
                "buyableQuantity": "number",
                "updatedAt": "string",
            },
            "sample_response": {
                "accountId": "ACC-EFICC-001",
                "symbol": "399300",
                "currency": "CNY",
                "availableCash": 235600,
                "buyableQuantity": 4800,
                "updatedAt": "2026-07-07T09:30:00.000Z",
            },
        },
        {
            "id": "api-buy-submit",
            "endpoint": "/api/trade/buy",
            "method": "POST",
            "purpose": "Submit buy order.",
            "request_schema": {
                "accountId": "string",
                "symbol": "string",
                "price": "number",
                "quantity": "number",
                "orderType": "LIMIT | MARKET",
            },
            "response_schema": {"orderId": "string", "status": "submitted | rejected", "message": "string"},
        },
    ]
}


class MockRegistryClient:
    """Mock async Registry API client used by the agent pipeline."""

    async def get_common_asset_list(self) -> dict[str, Any]:
        await asyncio.sleep(0)
        return COMMON_ASSET_INDEX

    async def get_asset_details(self, asset_ids: list[str]) -> dict[str, Any]:
        await asyncio.sleep(0)
        details = [ASSET_DETAILS[asset_id] for asset_id in asset_ids if asset_id in ASSET_DETAILS]
        return {
            "requested_asset_ids": asset_ids,
            "assets": details,
            "components": [item for item in details if item.get("asset_type") == "component"],
            "templates": [item for item in details if item.get("asset_type") == "template"],
        }

    async def get_business_apis(self, business_type: str) -> dict[str, Any]:
        await asyncio.sleep(0)
        normalized = business_type if business_type in BUSINESS_APIS else "EFICC"
        return {
            "business_type": normalized,
            "apis": BUSINESS_APIS[normalized],
        }


registry_client = MockRegistryClient()
