import React, { useEffect, useMemo, useState } from "react";
import type { OrderBookLevel, TradeSymbol } from "../../mocks/eficcTradeMarketAssets";
import {
  getAvailableCash,
  getOrderBook,
  searchSymbol,
  submitBuyOrder,
  type BuyOrderPayload,
} from "../../services/mockEficcTradeApi";

type BuyOrderPanelProps = {
  symbol: string;
  accountId: string;
  defaultOrderType?: "LIMIT" | "MARKET";
  onSymbolChange: (symbol: string) => void;
  onSubmit?: (payload: BuyOrderPayload) => Promise<void> | void;
};

const emptyLevels: OrderBookLevel[] = [];

const formatNumber = (value: number) =>
  new Intl.NumberFormat("zh-CN", { maximumFractionDigits: 2 }).format(value);

const BuyOrderPanel: React.FC<BuyOrderPanelProps> = ({
  symbol,
  accountId,
  defaultOrderType = "LIMIT",
  onSymbolChange,
  onSubmit,
}) => {
  const [asset, setAsset] = useState<TradeSymbol | null>(null);
  const [asks, setAsks] = useState<OrderBookLevel[]>(emptyLevels);
  const [bids, setBids] = useState<OrderBookLevel[]>(emptyLevels);
  const [draftSymbol, setDraftSymbol] = useState(symbol);
  const [orderType, setOrderType] = useState<"LIMIT" | "MARKET">(defaultOrderType);
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("100");
  const [loading, setLoading] = useState(false);
  const [lastMessage, setLastMessage] = useState(
    "Mock API ready: api-symbol-search, api-order-book, api-available-cash, api-buy-submit",
  );

  useEffect(() => {
    let alive = true;

    async function loadTradeData() {
      setLoading(true);
      const [nextAsset, nextBook, cash] = await Promise.all([
        searchSymbol(symbol),
        getOrderBook(symbol),
        getAvailableCash(accountId, symbol),
      ]);

      if (!alive) return;
      setAsset({
        ...nextAsset,
        availableCash: cash.availableCash,
        availableQuantity: cash.buyableQuantity,
      });
      setAsks(nextBook.asks);
      setBids(nextBook.bids);
      setPrice((current) => current || nextAsset.lastPrice.toFixed(2));
      setDraftSymbol(symbol);
      setLastMessage(`Loaded market and cash APIs: ${cash.updatedAt.slice(11, 19)}`);
      setLoading(false);
    }

    loadTradeData();
    return () => {
      alive = false;
    };
  }, [accountId, symbol]);

  const estimatedAmount = useMemo(() => {
    const parsedPrice = Number(price) || 0;
    const parsedQuantity = Number(quantity) || 0;
    return parsedPrice * parsedQuantity;
  }, [price, quantity]);

  const applyPositionRatio = (ratio: number) => {
    if (!asset) return;
    const referencePrice = Number(price) || asset.lastPrice;
    const affordable = Math.floor((asset.availableCash * ratio) / referencePrice / 100) * 100;
    setQuantity(String(Math.max(100, affordable)));
  };

  const refresh = async () => {
    const nextAsset = await searchSymbol(symbol);
    const nextBook = await getOrderBook(symbol);
    const cash = await getAvailableCash(accountId, symbol, Number(price) || nextAsset.lastPrice);
    setAsset({
      ...nextAsset,
      availableCash: cash.availableCash,
      availableQuantity: cash.buyableQuantity,
    });
    setAsks(nextBook.asks);
    setBids(nextBook.bids);
    setLastMessage("Refreshed market depth and available cash from mock APIs.");
  };

  const handleSymbolBlur = () => {
    const normalized = draftSymbol.trim() || symbol;
    setDraftSymbol(normalized);
    onSymbolChange(normalized);
    setPrice("");
  };

  const handleSubmit = async () => {
    const payload: BuyOrderPayload = {
      accountId,
      symbol,
      price: Number(price),
      quantity: Number(quantity),
      orderType,
    };
    await onSubmit?.(payload);
    const response = await submitBuyOrder(payload);
    setLastMessage(`${response.status}: ${response.message}`);
  };

  const safeAsset = asset ?? {
    symbol,
    name: "--",
    market: "SZ" as const,
    lastPrice: 0,
    change: 0,
    changePercent: 0,
    availableQuantity: 0,
    availableCash: 0,
  };

  return (
    <section className="h-full min-w-[360px] bg-white border border-outline-variant flex flex-col">
      <div className="h-8 px-2 border-b border-outline-variant flex items-center justify-between bg-surface-container-low">
        <div className="flex items-center gap-1.5">
          <span className="text-sm font-bold text-on-surface">Buy</span>
          {loading && <span className="text-[10px] text-secondary">loading</span>}
        </div>
        <button type="button" className="text-xs font-bold text-secondary hover:underline" onClick={refresh}>
          Refresh
        </button>
      </div>

      <div className="flex-1 grid grid-cols-[1fr_92px] min-h-0">
        <div className="p-2 space-y-2 border-r border-outline-variant">
          <label className="grid grid-cols-[48px_1fr] items-center gap-1 text-xs">
            <span className="font-bold">Symbol</span>
            <input
              value={draftSymbol}
              onChange={(event) => setDraftSymbol(event.target.value)}
              onBlur={handleSymbolBlur}
              className="h-7 border border-outline-variant px-2 text-right font-mono focus:outline-none focus:border-secondary"
            />
          </label>

          <div className="grid grid-cols-[48px_1fr] items-center gap-1 text-xs">
            <span className="font-bold">Name</span>
            <span className="h-7 border border-outline-variant px-2 flex items-center bg-surface-container-lowest">
              {safeAsset.name}
            </span>
          </div>

          <label className="grid grid-cols-[48px_1fr] items-center gap-1 text-xs">
            <span className="font-bold">Type</span>
            <select
              value={orderType}
              onChange={(event) => setOrderType(event.target.value as "LIMIT" | "MARKET")}
              className="h-7 border border-outline-variant px-2 focus:outline-none focus:border-secondary"
            >
              <option value="LIMIT">Limit</option>
              <option value="MARKET">Market</option>
            </select>
          </label>

          <label className="grid grid-cols-[48px_1fr] items-center gap-1 text-xs">
            <span className="font-bold">Price</span>
            <input
              value={price}
              onChange={(event) => setPrice(event.target.value)}
              className="h-7 border border-outline-variant px-2 text-right font-mono focus:outline-none focus:border-secondary"
            />
          </label>

          <label className="grid grid-cols-[48px_1fr] items-center gap-1 text-xs">
            <span className="font-bold">Qty</span>
            <input
              value={quantity}
              onChange={(event) => setQuantity(event.target.value)}
              className="h-7 border border-outline-variant px-2 text-right font-mono focus:outline-none focus:border-secondary"
            />
          </label>

          <div className="grid grid-cols-[48px_1fr] items-center gap-1 text-xs">
            <span className="font-bold">Cash</span>
            <div className="grid grid-cols-5 gap-1">
              {[
                ["All", 1],
                ["1/2", 0.5],
                ["1/3", 1 / 3],
                ["1/4", 0.25],
                ["1/5", 0.2],
              ].map(([label, ratio]) => (
                <button
                  key={String(label)}
                  type="button"
                  onClick={() => applyPositionRatio(Number(ratio))}
                  className="h-7 border border-outline-variant text-[11px] font-bold hover:bg-secondary-container"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={handleSubmit}
            className="w-full h-8 bg-[#ef4444] text-white text-sm font-bold hover:brightness-95"
          >
            Buy
          </button>

          <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[11px] pt-1">
            <span>Can buy: {formatNumber(safeAsset.availableQuantity)}</span>
            <span>Last: {safeAsset.lastPrice.toFixed(2)}</span>
            <span>Amount: {formatNumber(estimatedAmount)}</span>
            <span>
              Chg:
              <span className={safeAsset.change >= 0 ? "text-red-500 ml-1" : "text-green-600 ml-1"}>
                {safeAsset.change.toFixed(2)}
              </span>
            </span>
          </div>
          <div className="text-[10px] text-on-surface-variant border-t border-outline-variant pt-2">
            {lastMessage}
          </div>
        </div>

        <div className="p-2 text-[11px] font-mono">
          {asks.map((level) => (
            <div key={`ask-${level.level}`} className="grid grid-cols-[28px_1fr] items-center gap-1 h-5">
              <span className="text-on-surface-variant">Ask{level.level}</span>
              <span className="text-right text-blue-600">{level.price.toFixed(2)}</span>
            </div>
          ))}
          <div className="h-px bg-outline-variant my-1" />
          {bids.map((level) => (
            <div key={`bid-${level.level}`} className="grid grid-cols-[28px_1fr] items-center gap-1 h-5">
              <span className="text-on-surface-variant">Bid{level.level}</span>
              <span className="text-right text-red-500">{level.price.toFixed(2)}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BuyOrderPanel;
