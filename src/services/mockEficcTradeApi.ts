import {
  eficcAssetDetails,
  eficcAssetSummary,
  findSymbol,
  klinePoints,
  orderBook,
  type KlinePoint,
  type OrderBookLevel,
  type TradeSymbol,
} from "../mocks/eficcTradeMarketAssets";

export type OrderBookResponse = {
  symbol: string;
  asks: OrderBookLevel[];
  bids: OrderBookLevel[];
  updatedAt: string;
};

export type KlinePeriod = "1m" | "day";

export type BuyOrderPayload = {
  accountId: string;
  symbol: string;
  price: number;
  quantity: number;
  orderType: "LIMIT" | "MARKET";
};

export type BuyOrderResponse = {
  orderId: string;
  status: "submitted" | "rejected";
  message: string;
};

export type AvailableCashResponse = {
  accountId: string;
  symbol: string;
  currency: "CNY";
  availableCash: number;
  buyableQuantity: number;
  updatedAt: string;
};

const wait = (ms = 180) => new Promise((resolve) => window.setTimeout(resolve, ms));

export async function getAssetSummary(businessType: string) {
  await wait(120);
  return {
    ...eficcAssetSummary,
    businessType,
  };
}

export async function getAssetDetails(assetIds: string[]) {
  await wait(160);
  return {
    ...eficcAssetDetails,
    requestedAssetIds: assetIds,
  };
}

export async function searchSymbol(keyword: string): Promise<TradeSymbol> {
  await wait();
  return findSymbol(keyword);
}

export async function getOrderBook(symbol: string): Promise<OrderBookResponse> {
  await wait();
  return {
    symbol,
    asks: orderBook.asks,
    bids: orderBook.bids,
    updatedAt: new Date().toISOString(),
  };
}

export async function getAvailableCash(
  accountId: string,
  symbol: string,
  price?: number,
): Promise<AvailableCashResponse> {
  await wait();
  const asset = findSymbol(symbol);
  const referencePrice = price && price > 0 ? price : asset.lastPrice;
  const buyableQuantity = Math.floor(asset.availableCash / referencePrice / 100) * 100;

  return {
    accountId,
    symbol: asset.symbol,
    currency: "CNY",
    availableCash: asset.availableCash,
    buyableQuantity,
    updatedAt: new Date().toISOString(),
  };
}

export async function getKline(symbol: string, period: KlinePeriod): Promise<KlinePoint[]> {
  await wait();
  const drift = symbol === "000300" ? 8 : 0;
  const multiplier = period === "day" ? 1.35 : 1;

  return klinePoints.map((point, index) => ({
    ...point,
    price: Number((point.price + drift + index * (period === "day" ? 1.2 : 0)).toFixed(2)),
    ma: Number((point.ma + drift).toFixed(2)),
    volume: Math.round(point.volume * multiplier),
  }));
}

export async function submitBuyOrder(payload: BuyOrderPayload): Promise<BuyOrderResponse> {
  await wait(240);

  if (!payload.symbol || payload.quantity <= 0 || payload.price <= 0) {
    return {
      orderId: "",
      status: "rejected",
      message: "Invalid mock order payload.",
    };
  }

  return {
    orderId: `MOCK-${Date.now().toString(36).toUpperCase()}`,
    status: "submitted",
    message: `Submitted ${payload.symbol} buy order for ${payload.quantity}.`,
  };
}
