export type TradeSymbol = {
  symbol: string;
  name: string;
  market: "SH" | "SZ";
  lastPrice: number;
  change: number;
  changePercent: number;
  availableQuantity: number;
  availableCash: number;
};

export type OrderBookLevel = {
  level: number;
  price: number;
  volume: number;
};

export type KlinePoint = {
  time: string;
  price: number;
  ma: number;
  volume: number;
  changePercent: number;
};

export const tradeSymbols: TradeSymbol[] = [
  {
    symbol: "399300",
    name: "沪深300",
    market: "SZ",
    lastPrice: 4828.16,
    change: -13.84,
    changePercent: -0.29,
    availableQuantity: 12000,
    availableCash: 235600,
  },
  {
    symbol: "000300",
    name: "沪深300指数",
    market: "SH",
    lastPrice: 4831.52,
    change: 6.24,
    changePercent: 0.13,
    availableQuantity: 8000,
    availableCash: 186400,
  },
];

export const orderBook = {
  asks: [
    { level: 5, price: 4830.18, volume: 5100 },
    { level: 4, price: 4829.86, volume: 4200 },
    { level: 3, price: 4829.42, volume: 3600 },
    { level: 2, price: 4829.08, volume: 2800 },
    { level: 1, price: 4828.72, volume: 1900 },
  ] satisfies OrderBookLevel[],
  bids: [
    { level: 1, price: 4828.16, volume: 2200 },
    { level: 2, price: 4827.86, volume: 3100 },
    { level: 3, price: 4827.32, volume: 3900 },
    { level: 4, price: 4826.94, volume: 4500 },
    { level: 5, price: 4826.48, volume: 5200 },
  ] satisfies OrderBookLevel[],
};

export const klinePoints: KlinePoint[] = [
  { time: "09:30", price: 4816, ma: 4812, volume: 56000, changePercent: -0.58 },
  { time: "09:45", price: 4824, ma: 4816, volume: 42000, changePercent: -0.42 },
  { time: "10:00", price: 4818, ma: 4817, volume: 31000, changePercent: -0.54 },
  { time: "10:15", price: 4807, ma: 4815, volume: 25000, changePercent: -0.77 },
  { time: "10:30", price: 4808, ma: 4813, volume: 22000, changePercent: -0.75 },
  { time: "10:45", price: 4812, ma: 4811, volume: 18000, changePercent: -0.66 },
  { time: "11:00", price: 4804, ma: 4809, volume: 16000, changePercent: -0.83 },
  { time: "11:15", price: 4798, ma: 4806, volume: 14000, changePercent: -0.95 },
  { time: "11:30", price: 4768, ma: 4798, volume: 52000, changePercent: -1.57 },
  { time: "13:15", price: 4779, ma: 4790, volume: 21000, changePercent: -1.34 },
  { time: "13:30", price: 4801, ma: 4788, volume: 26000, changePercent: -0.89 },
  { time: "13:45", price: 4807, ma: 4792, volume: 24000, changePercent: -0.77 },
  { time: "14:00", price: 4792, ma: 4794, volume: 19000, changePercent: -1.08 },
  { time: "14:15", price: 4781, ma: 4792, volume: 17000, changePercent: -1.30 },
  { time: "14:30", price: 4777, ma: 4789, volume: 15000, changePercent: -1.38 },
  { time: "14:45", price: 4779, ma: 4786, volume: 18000, changePercent: -1.34 },
  { time: "15:00", price: 4776, ma: 4782, volume: 22000, changePercent: -1.40 },
];

export const eficcAssetSummary = {
  businessType: "EFICC",
  components: [
    {
      id: "eficc-buy-order-panel",
      name: "买入委托组件",
      type: "component",
      tags: ["交易", "买入", "委托", "盘口", "快捷仓位"],
      description: "提供代码输入、限价委托、价格数量、快捷仓位、五档盘口和买入提交。",
    },
    {
      id: "eficc-kline-market-chart",
      name: "K线行情组件",
      type: "component",
      tags: ["行情", "K线", "分时", "均线", "成交量"],
      description: "展示分时/K线行情、均线、成交量、价格轴和涨跌幅轴。",
    },
  ],
  templates: [
    {
      id: "eficc-trade-market-layout",
      name: "交易行情左右布局模板",
      type: "template",
      description: "左侧交易委托，右侧行情图表的交易工作台布局。",
    },
  ],
};

export const eficcAssetDetails = {
  template: {
    id: "eficc-trade-market-layout",
    name: "交易行情左右布局模板",
    importPath: "@registry/templates/eficc-trade-market-layout",
    composedComponents: ["eficc-buy-order-panel", "eficc-kline-market-chart"],
    apiDependencies: ["api-symbol-search", "api-order-book", "api-available-cash", "api-kline", "api-buy-submit"],
    stateBindings: ["symbol", "period", "accountId"],
  },
  apis: [
    { id: "api-symbol-search", method: "GET", endpoint: "/api/market/symbol/search" },
    { id: "api-order-book", method: "GET", endpoint: "/api/market/order-book" },
    { id: "api-available-cash", method: "GET", endpoint: "/api/trade/account/available-cash" },
    { id: "api-kline", method: "GET", endpoint: "/api/market/kline" },
    { id: "api-buy-submit", method: "POST", endpoint: "/api/trade/buy" },
  ],
};

export function findSymbol(symbol: string): TradeSymbol {
  return tradeSymbols.find((item) => item.symbol === symbol) ?? tradeSymbols[0];
}
