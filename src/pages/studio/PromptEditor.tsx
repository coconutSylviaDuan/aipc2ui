import React from "react";

const PromptEditor: React.FC = () => {
  return (
    <div className="bg-white border border-outline-variant h-[220px] flex flex-col mb-4 overflow-hidden shrink-0">
      <div className="bg-surface-container-high px-md py-2 border-b border-outline-variant shrink-0">
        <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">界面提示词</span>
      </div>
      <textarea
        className="flex-1 p-md mono-font text-[12px] leading-relaxed resize-none focus:outline-none min-h-0"
        defaultValue={`# 买卖界面UI生成提示词

当前需求：仅生成独立买卖委托交易组件，无需持仓、当日委托页面。
界面强制要素：
1. 顶部买入/卖出切换Tab；
2. 股票代码输入框+证券名称市场只读展示；
3. 委托价格输入框+涨跌停小字提示；
4. 委托数量输入框+1/3/5/10成快捷按钮；
5. 数量下方灰色最大可委托提示文本，资金不足标红；
6. 底部提交委托按钮，非法条件置灰不可点击。
交互要求：
1. 代码输入自动调用/api/trade/stockInfo；
2. 切换买卖Tab自动调用/api/trade/calcMaxEntrust刷新可委托数量；
3. 提交按钮触发/api/trade/entrustSubmit，下单成功刷新资金、可委托数量；
4. 前端本地校验：价格在跌停-涨停区间、买入数量100整数倍、卖出数量不超过可用持仓。
输出要求：输出完整组件代码，包含样式、事件绑定、接口请求逻辑、数值计算函数。`}
      />
    </div>
  );
};

export default PromptEditor;
