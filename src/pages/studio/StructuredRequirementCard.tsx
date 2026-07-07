import React from "react";
import { useAgentStore } from "../../stores/agentStore";
import ConfidenceBadge from "./ConfidenceBadge";

const StructuredRequirementCard: React.FC = () => {
  const data = useAgentStore((s) => s.structuredRequirement);

  if (!data) return null;

  const apiCapabilities = data.required_api_capabilities ?? [];
  const legacyApis = data.required_apis ?? [];

  return (
    <div className="bg-white border border-outline-variant rounded-lg p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-on-surface">结构化需求分析</h3>
        <ConfidenceBadge confidence={data.confidence} />
      </div>

      <div className="flex items-center gap-2">
        <span className="text-[10px] font-bold uppercase text-on-surface-variant">业务类型</span>
        <span className="text-[11px] px-2 py-0.5 rounded bg-primary/10 text-primary font-bold">
          {data.business_type}
        </span>
      </div>

      <Section title="需要的组件" count={data.required_components.length}>
        {data.required_components.map((component, index) => (
          <div
            key={index}
            className="flex items-start justify-between py-1.5 border-b border-outline-variant/50 last:border-0"
          >
            <div>
              <span className="text-xs font-bold text-on-surface">{component.name}</span>
              <p className="text-[10px] text-on-surface-variant">{component.purpose}</p>
            </div>
            <span
              className={`text-[10px] px-1.5 py-0.5 rounded shrink-0 ${
                component.reuse_possible ? "bg-green-50 text-green-700" : "bg-yellow-50 text-yellow-700"
              }`}
            >
              {component.reuse_possible ? "可复用" : "需新建"}
            </span>
          </div>
        ))}
      </Section>

      <Section title="需要的模板" count={data.required_templates.length}>
        {data.required_templates.map((template, index) => (
          <div key={index} className="py-1.5 border-b border-outline-variant/50 last:border-0">
            <span className="text-xs font-bold text-on-surface">{template.name}</span>
            <p className="text-[10px] text-on-surface-variant">{template.purpose}</p>
            <p className="text-[10px] text-on-surface-variant mt-0.5">
              建议布局: {template.suggested_layout}
            </p>
          </div>
        ))}
      </Section>

      <Section title="API 能力需求" count={apiCapabilities.length || legacyApis.length}>
        {apiCapabilities.length > 0
          ? apiCapabilities.map((item, index) => {
              const capability = typeof item === "string" ? item : item.capability;
              const purpose = typeof item === "string" ? "" : item.purpose;
              return (
                <div key={index} className="py-1.5 border-b border-outline-variant/50 last:border-0">
                  <span className="text-xs font-bold text-on-surface">{capability}</span>
                  {purpose && <p className="text-[10px] text-on-surface-variant">{purpose}</p>}
                </div>
              );
            })
          : legacyApis.map((api, index) => (
              <div key={index} className="flex items-center gap-2 py-1 text-xs">
                <span
                  className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                    api.method === "GET" ? "bg-blue-50 text-blue-700" : "bg-orange-50 text-orange-700"
                  }`}
                >
                  {api.method}
                </span>
                <code className="text-[10px] text-on-surface">{api.endpoint}</code>
                <span className="text-[10px] text-on-surface-variant ml-auto">{api.purpose}</span>
              </div>
            ))}
      </Section>

      <div className="bg-surface-container-low rounded p-3">
        <span className="text-[10px] font-bold uppercase text-on-surface-variant block mb-1">分析依据</span>
        <p className="text-[11px] text-on-surface leading-relaxed">{data.analysis}</p>
      </div>
    </div>
  );
};

const Section: React.FC<{ title: string; count: number; children: React.ReactNode }> = ({
  title,
  count,
  children,
}) => (
  <div>
    <div className="flex items-center gap-2 mb-1.5">
      <span className="text-[10px] font-bold uppercase text-on-surface-variant">{title}</span>
      <span className="text-[10px] bg-surface-container-low px-1.5 rounded-full text-on-surface-variant">
        {count}
      </span>
    </div>
    {children}
  </div>
);

export default StructuredRequirementCard;
