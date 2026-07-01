import React from "react";
import Header from "../../components/layout/Header";
import ComponentList from "../../components/widgets/ComponentList";
import VersionTable from "../../components/widgets/VersionTable";
import PushTaskCard from "../../components/widgets/PushTaskCard";
import ChartBar from "../../components/widgets/ChartBar";
import StatCard from "../../components/ui/StatCard";

const components = [
  { name: "买卖委托交易组件", status: "已发布", active: true, calls: 12840 },
  { name: "资产组合风险评估", status: "已发布", active: false, calls: 5623 },
  { name: "实时 K 线行情模块", status: "测试中", active: false, calls: 842 },
  { name: "客户资金查询接口", status: "已发布", active: false, calls: 34201 },
  { name: "持仓明细管理", status: "已下架", active: false, calls: 0 },
  { name: "AI 智能选股模块", status: "测试中", active: false, calls: 256 },
];

const versions = [
  { ver: "v2.4.1", time: "2026-06-15 14:32", user: "张伟", status: "已发布", calls: 8420, note: "修复委托价格精度问题", current: true },
  { ver: "v2.4.0", time: "2026-06-10 09:15", user: "李娜", status: "已发布", calls: 3520, note: "新增快捷下单功能", current: false },
  { ver: "v2.3.2", time: "2026-05-28 16:40", user: "王强", status: "历史版本", calls: 900, note: "优化查询性能", current: false },
  { ver: "v2.3.1", time: "2026-05-15 11:20", user: "赵敏", status: "已回退", calls: 0, note: "存在登录态问题", current: false },
  { ver: "v2.3.0", time: "2026-05-01 10:00", user: "张伟", status: "历史版本", calls: 0, note: "重构交易流程", current: false },
];

const pushTasks = [
  { name: "VIP 客户专属推送", targetCount: 328, version: "v2.4.1", status: "推送中" },
  { name: "机构客户白名单", targetCount: 56, version: "v2.4.1", status: "推送中" },
  { name: "内部测试环境", targetCount: 12, version: "v2.4.0", status: "已停止" },
];

const chartData = [
  { day: "06-13", value: 68 },
  { day: "06-14", value: 82 },
  { day: "06-15", value: 75 },
  { day: "06-16", value: 91 },
  { day: "06-17", value: 95 },
  { day: "06-18", value: 78 },
  { day: "06-19", value: 100 },
];

const filterOptions = ["全部", "已发布", "测试中", "已下架"];

const PublishManagement: React.FC = () => {
  return (
    <div className="ml-[280px] w-screen h-screen flex flex-col">
      <Header title="发布管理" />
      <div className="flex-1 flex overflow-hidden">
        <div className="w-80 border-r border-outline-variant bg-white p-lg space-y-lg overflow-y-auto shrink-0">
          <ComponentList items={components} />
          <section>
            <label className="text-[10px] font-bold uppercase block mb-sm">快速筛选</label>
            <div className="space-y-1 text-[12px]">
              {filterOptions.map((f) => (
                <div key={f} className="flex items-center gap-2 py-1 text-on-surface-variant hover:text-primary cursor-pointer">
                  <span className="material-symbols-outlined text-[14px]">radio_button_unchecked</span>
                  <span>{f}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
        <div className="flex-1 bg-surface-container-low overflow-y-auto p-gutter space-y-gutter">
          <div className="bg-white border border-outline-variant p-lg">
            <div className="flex justify-between items-start mb-md">
              <div>
                <h2 className="text-[18px] font-bold text-primary mb-1">买卖委托交易组件</h2>
                <div className="flex items-center gap-3 text-[12px] text-on-surface-variant">
                  <span>当前版本: v2.4.1</span>
                  <span>|</span>
                  <span>状态: 已发布</span>
                  <span>|</span>
                  <span>发布时间: 2026-06-15 14:32</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="px-4 py-2 border border-outline-variant bg-white text-[13px] font-medium rounded hover:bg-surface-container transition-colors">功能预览</button>
                <button className="px-4 py-2 border border-outline-variant bg-white text-[13px] font-medium rounded hover:bg-surface-container transition-colors">定向客户推送</button>
                <button className="px-4 py-2 border border-outline-variant bg-white text-[13px] font-medium rounded hover:bg-surface-container transition-colors text-yellow-700">下架</button>
                <button className="px-4 py-2 bg-primary text-white text-[13px] font-medium rounded hover:bg-slate-800 transition-colors">发布新版本</button>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-lg">
            <StatCard label="总调用次数" value="12,840" trend={{ text: "↑ 12.5% 较上周", positive: true }} />
            <StatCard label="今日调用" value="1,243" trend={{ text: "平均 52 次/小时" }} />
            <StatCard label="成功调用率" value="99.2%" trend={{ text: "失败 102 次", positive: true }} />
            <StatCard label="覆盖客户数" value="2,456" trend={{ text: "查看详情 →" }} />
          </div>
          <div className="bg-white border border-outline-variant">
            <div className="px-lg py-sm border-b border-outline-variant bg-surface-container-high flex justify-between items-center shrink-0">
              <span className="text-[12px] font-bold text-on-surface-variant uppercase tracking-wider">版本管理与回退</span>
              <div className="flex items-center gap-2">
                <select className="text-[11px] px-2 py-1 border border-outline-variant rounded bg-white">
                  <option>按版本号</option>
                  <option>按发布时间</option>
                </select>
              </div>
            </div>
            <VersionTable versions={versions} />
          </div>
          <div className="bg-white border border-outline-variant">
            <div className="px-lg py-sm border-b border-outline-variant bg-surface-container-high flex justify-between items-center shrink-0">
              <span className="text-[12px] font-bold text-on-surface-variant uppercase tracking-wider">定向客户推送管理</span>
              <button className="text-[11px] px-3 py-1 bg-secondary text-white rounded hover:bg-secondary/80 transition-colors font-medium">+ 新建推送</button>
            </div>
            <div className="p-lg space-y-md">
              <div className="grid grid-cols-3 gap-md">
                {pushTasks.map((task, idx) => (
                  <PushTaskCard key={idx} {...task} />
                ))}
              </div>
            </div>
          </div>
          <div className="bg-white border border-outline-variant">
            <div className="px-lg py-sm border-b border-outline-variant bg-surface-container-high flex justify-between items-center shrink-0">
              <span className="text-[12px] font-bold text-on-surface-variant uppercase tracking-wider">调用次数统计 (近 7 天)</span>
              <div className="flex gap-2 text-[11px]">
                <button className="px-3 py-1 bg-primary text-white rounded">近 7 天</button>
                <button className="px-3 py-1 border border-outline-variant rounded hover:bg-surface-container">近 30 天</button>
                <button className="px-3 py-1 border border-outline-variant rounded hover:bg-surface-container">近 90 天</button>
              </div>
            </div>
            <div className="p-lg">
              <ChartBar data={chartData} />
              <div className="mt-4 grid grid-cols-3 gap-md pt-md border-t border-outline-variant">
                <div>
                  <div className="text-[11px] text-on-surface-variant mb-1">平均日调用</div>
                  <div className="text-[18px] font-bold text-primary">1,834 次</div>
                </div>
                <div>
                  <div className="text-[11px] text-on-surface-variant mb-1">峰值调用</div>
                  <div className="text-[18px] font-bold text-on-surface">2,451 次 (06-17)</div>
                </div>
                <div>
                  <div className="text-[11px] text-on-surface-variant mb-1">总调用</div>
                  <div className="text-[18px] font-bold text-on-surface">12,840 次</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PublishManagement;
