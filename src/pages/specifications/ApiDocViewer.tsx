import React from "react";

const ApiDocViewer: React.FC = () => {
  return (
    <div className="space-y-md">
      <h1 className="font-bold text-lg"># 市场订单下单规范</h1>
      <p className="text-sm">本接口用于高频交易工作流中的市价单批量执行，支持买入/卖出双向委托。</p>
      <h2 className="font-bold text-sm mt-4">## 接口信息</h2>
      <p className="text-sm">- **接口编号**：410410</p>
      <p className="text-sm">- **接口名称**：证券委托</p>
      <p className="text-sm">- **请求方式**：POST</p>
      <p className="text-sm">- **接口地址**：/v2/market/order</p>
      <h2 className="font-bold text-sm mt-4">## 前置依赖</h2>
      <ul className="list-disc list-inside text-sm space-y-1">
        <li>客户身份认证接口：/v1/auth/login（获取 session_token）</li>
        <li>账户资金可用查询：/v2/account/cash（校验资金是否充足）</li>
        <li>证券持仓查询：/v2/account/position（卖出前校验持仓）</li>
        <li>股票基础信息：/v1/market/stockInfo（校验股票代码有效性）</li>
        <li>风控校验：/v2/risk/check（下单前风控拦截）</li>
      </ul>
    </div>
  );
};

export default ApiDocViewer;
