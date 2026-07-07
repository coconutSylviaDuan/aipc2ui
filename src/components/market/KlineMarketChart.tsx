import React, { useEffect, useState } from "react";
import {
  Area,
  Bar,
  CartesianGrid,
  ComposedChart,
  Line,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { KlinePoint, TradeSymbol } from "../../mocks/eficcTradeMarketAssets";
import { findSymbol } from "../../mocks/eficcTradeMarketAssets";
import { getKline } from "../../services/mockEficcTradeApi";

type KlineMarketChartProps = {
  symbol: string;
  market: "SH" | "SZ";
  period: "1m" | "day";
  showVolume?: boolean;
  showMA?: boolean;
  onPeriodChange?: (period: "1m" | "day") => void;
};

const KlineMarketChart: React.FC<KlineMarketChartProps> = ({
  symbol,
  market,
  period,
  showVolume = true,
  showMA = true,
  onPeriodChange,
}) => {
  const [asset, setAsset] = useState<TradeSymbol>(() => findSymbol(symbol));
  const [points, setPoints] = useState<KlinePoint[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let alive = true;

    async function loadKline() {
      setLoading(true);
      const [nextAsset, nextPoints] = await Promise.all([
        Promise.resolve(findSymbol(symbol)),
        getKline(symbol, period),
      ]);

      if (!alive) return;
      setAsset(nextAsset);
      setPoints(nextPoints);
      setLoading(false);
    }

    loadKline();
    return () => {
      alive = false;
    };
  }, [symbol, period]);

  const positive = asset.change >= 0;
  const axisColor = positive ? "#ef4444" : "#16a34a";

  return (
    <section className="h-full bg-white border border-outline-variant flex flex-col min-w-0">
      <div className="h-10 px-3 border-b border-outline-variant bg-surface-container-low flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-on-surface">{asset.name}</span>
            <span className="text-xs font-mono text-on-surface-variant">{asset.symbol}</span>
            <span className="text-[10px] px-1.5 py-0.5 border border-outline-variant bg-white">{market}</span>
            {loading && <span className="text-[10px] text-secondary">api-kline loading</span>}
          </div>
          <div className="flex items-center gap-3 text-[11px] mt-0.5">
            <span className={positive ? "text-red-500" : "text-green-600"}>{asset.lastPrice.toFixed(2)}</span>
            <span className={positive ? "text-red-500" : "text-green-600"}>
              {asset.change.toFixed(2)} / {asset.changePercent.toFixed(2)}%
            </span>
          </div>
        </div>

        <div className="flex border border-outline-variant">
          {[
            ["1m", "Intraday"],
            ["day", "Day K"],
          ].map(([value, label]) => (
            <button
              key={value}
              type="button"
              onClick={() => onPeriodChange?.(value as "1m" | "day")}
              className={`h-7 px-3 text-xs font-bold ${
                period === value ? "bg-secondary text-white" : "bg-white text-on-surface-variant hover:bg-surface-container-low"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="h-6 px-3 flex items-center gap-4 text-[11px] border-b border-outline-variant">
        <span className="text-secondary font-bold">{period === "1m" ? "Intraday" : "Day K"}</span>
        {showMA && <span className="text-orange-500">MA</span>}
        {showVolume && <span className="text-amber-500">Volume</span>}
        <span className="ml-auto text-on-surface-variant">Mock API: /api/market/kline</span>
      </div>

      <div className="flex-1 min-h-[220px] p-3">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={points} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
            <defs>
              <linearGradient id="marketLineFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#60a5fa" stopOpacity={0.28} />
                <stop offset="95%" stopColor="#60a5fa" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#e5e7eb" vertical={false} />
            <XAxis dataKey="time" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} minTickGap={24} />
            <YAxis yAxisId="price" orientation="left" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} domain={["dataMin - 12", "dataMax + 12"]} />
            <YAxis yAxisId="percent" orientation="right" tick={{ fontSize: 10, fill: axisColor }} axisLine={false} tickLine={false} domain={[-2, 2]} tickFormatter={(value) => `${Number(value).toFixed(2)}%`} />
            <YAxis yAxisId="volume" hide domain={[0, "dataMax + 20000"]} />
            <Tooltip
              contentStyle={{ borderRadius: 4, borderColor: "#c6c6cd", fontSize: 12 }}
              formatter={(value, name) => {
                if (name === "volume") return [formatVolume(Number(value)), "Volume"];
                return [Number(value).toFixed(2), name === "ma" ? "MA" : "Price"];
              }}
            />
            <ReferenceLine yAxisId="percent" y={0} stroke="#9ca3af" strokeDasharray="3 3" />
            {showVolume && <Bar yAxisId="volume" dataKey="volume" barSize={10} fill="#fbbf24" opacity={0.72} />}
            <Area yAxisId="price" type="monotone" dataKey="price" fill="url(#marketLineFill)" stroke="#60a5fa" strokeWidth={1.5} dot={false} />
            {showMA && <Line yAxisId="price" type="monotone" dataKey="ma" stroke="#f59e0b" strokeWidth={1.2} dot={false} />}
            <Line yAxisId="percent" type="monotone" dataKey="changePercent" stroke="transparent" dot={false} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
};

const formatVolume = (value: number) => {
  if (value >= 10000) return `${(value / 10000).toFixed(1)}w`;
  return String(value);
};

export default KlineMarketChart;
