import React from "react";

const SchemaViewer: React.FC = () => {
  return (
    <div className="space-y-4">
      <div className="bg-slate-50 border border-outline-variant rounded-sm p-md">
        <div className="flex items-center justify-between mb-md pb-sm border-b border-outline-variant">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px] text-primary">data_object</span>
            <span className="font-bold text-[14px]">接口：410410 证券委托</span>
          </div>
          <span className="text-[10px] text-on-surface-variant uppercase tracking-wider font-bold">POST /v2/trade/410411</span>
        </div>
        <div className="mb-3">
          <span className="text-[11px] font-bold text-primary uppercase block mb-2">请求参数 (Request Body)</span>
          <table className="w-full text-[11px]">
            <thead>
              <tr className="border-b border-outline-variant bg-surface-container-lowest">
                <th className="text-left p-2 font-bold">字段</th>
                <th className="text-left p-2 font-bold">类型</th>
                <th className="text-left p-2 font-bold">必填</th>
                <th className="text-left p-2 font-bold">说明</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-outline-variant"><td className="p-2 font-mono font-bold">Stkcode</td><td className="p-2">String</td><td className="p-2">是</td><td className="p-2">股票代码</td></tr>
              <tr className="border-b border-outline-variant"><td className="p-2 font-mono font-bold">stknum</td><td className="p-2">Integer</td><td className="p-2">是</td><td className="p-2">股票数量</td></tr>
              <tr className="border-b border-outline-variant"><td className="p-2 font-mono font-bold">stkprice</td><td className="p-2">Decimal</td><td className="p-2">是</td><td className="p-2">价格</td></tr>
              <tr className="border-b border-outline-variant"><td className="p-2 font-mono font-bold">bsflag</td><td className="p-2">String</td><td className="p-2">是</td><td className="p-2">买卖方向：0b=买入，0s=卖出</td></tr>
              <tr><td className="p-2 font-mono font-bold">secuid</td><td className="p-2">String</td><td className="p-2">是</td><td className="p-2">证券账号</td></tr>
            </tbody>
          </table>
        </div>
        <div>
          <span className="text-[11px] font-bold text-primary uppercase block mb-2">响应参数 (Response)</span>
          <table className="w-full text-[11px]">
            <thead>
              <tr className="border-b border-outline-variant bg-surface-container-lowest">
                <th className="text-left p-2 font-bold">字段</th>
                <th className="text-left p-2 font-bold">类型</th>
                <th className="text-left p-2 font-bold">说明</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-outline-variant"><td className="p-2 font-mono font-bold">order_id</td><td className="p-2">String</td><td className="p-2">委托编号</td></tr>
              <tr className="border-b border-outline-variant"><td className="p-2 font-mono font-bold">status</td><td className="p-2">String</td><td className="p-2">委托状态：pending/filled/rejected</td></tr>
              <tr><td className="p-2 font-mono font-bold">msg</td><td className="p-2">String</td><td className="p-2">返回信息</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SchemaViewer;
