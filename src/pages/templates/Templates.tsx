import React, { useEffect, useState } from "react";
import Header from "../../components/layout/Header";
import { eficcAssetDetails, eficcAssetSummary } from "../../mocks/eficcTradeMarketAssets";
import { getAssetDetails, getAssetSummary } from "../../services/mockEficcTradeApi";

const requestedAssetIds = [
  "eficc-buy-order-panel",
  "eficc-kline-market-chart",
  "eficc-trade-market-layout",
  "api-symbol-search",
  "api-order-book",
  "api-available-cash",
  "api-kline",
  "api-buy-submit",
];

const Templates: React.FC = () => {
  const [assetStatus, setAssetStatus] = useState("Waiting for mock registry APIs...");

  useEffect(() => {
    let alive = true;

    async function loadAssets() {
      setAssetStatus("Calling getAssetSummary(EFICC)...");
      const summary = await getAssetSummary("EFICC");

      setAssetStatus("Calling getAssetDetails(candidateAssetIds)...");
      const details = await getAssetDetails(requestedAssetIds);

      if (!alive) return;
      setAssetStatus(
        `Loaded ${summary.components.length} components, ${summary.templates.length} template, ${details.apis.length} APIs`,
      );
    }

    loadAssets();
    return () => {
      alive = false;
    };
  }, []);

  return (
    <div className="ml-[280px] w-screen h-screen flex flex-col">
      <Header title="Template Asset Analysis" />
      <div className="flex-1 overflow-y-auto bg-surface-container-low p-gutter">
        <div className="max-w-7xl mx-auto space-y-4">
          <section className="bg-white border border-outline-variant p-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-[10px] font-bold uppercase text-on-surface-variant">Mock Requirement</div>
                <h1 className="text-xl font-bold mt-1">EFICC CSI 300 Market Trading Template</h1>
                <p className="text-sm text-on-surface-variant mt-2 max-w-4xl leading-relaxed">
                  Generate an EFICC page plan for a CSI 300 market trading template. The left side should reuse an existing
                  buy order component. The right side should reuse an existing K-line market chart component. The agent should
                  analyze assets, match reusable components and APIs, then produce an implementation plan only.
                </p>
              </div>
              <div className="text-[11px] font-mono px-3 py-2 border border-outline-variant bg-surface-container-low min-w-[280px]">
                {assetStatus}
              </div>
            </div>
          </section>

          <div className="grid grid-cols-2 gap-4">
            <StageCard
              stage="Stage 1"
              title="Requirement Structuring"
              description="The orchestrator calls the common asset index first. Codex receives the user requirement plus lightweight assets and selects EFICC candidates."
              calls={["getAssetSummary('EFICC')"]}
              result={[
                "business_type: EFICC",
                "candidate components: eficc-buy-order-panel, eficc-kline-market-chart",
                "candidate template: eficc-trade-market-layout",
                "required API capabilities: symbol search, order book, kline, buy submit",
              ]}
            />

            <StageCard
              stage="Stage 2"
              title="Asset Retrieval"
              description="The backend deterministically retrieves full detail for candidate assets and all EFICC business APIs. Codex does not scan the whole repository."
              calls={["getAssetDetails(candidateAssetIds)", "getBusinessApis('EFICC')"]}
              result={[
                "component detail: props, usage examples, function scope",
                "template detail: slots, component relations, state bindings",
                "API detail: endpoint, method, request schema, response schema",
              ]}
            />

            <StageCard
              stage="Stage 3"
              title="Asset Match Analysis"
              description="Codex checks whether retrieved assets satisfy the requirement. This stage decides reuse, extend or create, but still does not generate files."
              calls={["codex.matchAssets(structuredRequirement, assetDetails, businessApis)"]}
              result={[
                "eficc-buy-order-panel: reuse",
                "eficc-kline-market-chart: reuse",
                "eficc-trade-market-layout: reuse_or_extend",
                "api gaps: none",
              ]}
            />

            <StageCard
              stage="Stage 4"
              title="Implementation Plan"
              description="Codex outputs a plan to create the final template later. The plan is the artifact here; the actual template file belongs to a later implementation stage."
              calls={["codex.generatePlan(matchResult)"]}
              result={[
                "files_to_create: src/templates/eficc/EficcTradeMarketTemplate.tsx",
                "reuse components: buy order panel, kline market chart",
                "wire state: symbol, period, accountId",
                "new_components_required: none",
              ]}
            />
          </div>

          <section className="grid grid-cols-[1fr_1fr_1fr] gap-4">
            <AssetList
              title="Common Asset Index"
              items={[
                ...eficcAssetSummary.components.map((item) => `${item.id} | ${item.name}`),
                ...eficcAssetSummary.templates.map((item) => `${item.id} | ${item.name}`),
              ]}
            />
            <AssetList title="Requested Detail Asset IDs" items={requestedAssetIds} />
            <AssetList
              title="EFICC API Inventory"
              items={eficcAssetDetails.apis.map((api) => `${api.method} ${api.endpoint}`)}
            />
          </section>
        </div>
      </div>
    </div>
  );
};

type StageCardProps = {
  stage: string;
  title: string;
  description: string;
  calls: string[];
  result: string[];
};

const StageCard: React.FC<StageCardProps> = ({ stage, title, description, calls, result }) => (
  <section className="bg-white border border-outline-variant p-4 min-h-[260px]">
    <div className="flex items-start justify-between gap-3">
      <div>
        <div className="text-[10px] font-bold uppercase text-secondary">{stage}</div>
        <h2 className="text-base font-bold mt-1">{title}</h2>
      </div>
      <span className="material-symbols-outlined text-[20px] text-on-surface-variant">account_tree</span>
    </div>
    <p className="text-xs text-on-surface-variant leading-relaxed mt-3">{description}</p>

    <div className="mt-4">
      <div className="text-[10px] font-bold uppercase text-on-surface-variant mb-1">Mock Calls</div>
      <div className="space-y-1">
        {calls.map((call) => (
          <div key={call} className="text-[11px] font-mono px-2 py-1 bg-surface-container-low border border-outline-variant">
            {call}
          </div>
        ))}
      </div>
    </div>

    <div className="mt-4">
      <div className="text-[10px] font-bold uppercase text-on-surface-variant mb-1">Expected Result</div>
      <ul className="space-y-1">
        {result.map((line) => (
          <li key={line} className="text-[11px] text-on-surface-variant font-mono truncate">
            {line}
          </li>
        ))}
      </ul>
    </div>
  </section>
);

type AssetListProps = {
  title: string;
  items: string[];
};

const AssetList: React.FC<AssetListProps> = ({ title, items }) => (
  <section className="bg-white border border-outline-variant p-4">
    <h3 className="text-sm font-bold">{title}</h3>
    <div className="mt-3 space-y-1">
      {items.map((item) => (
        <div key={item} className="text-[11px] font-mono text-on-surface-variant px-2 py-1 border border-outline-variant">
          {item}
        </div>
      ))}
    </div>
  </section>
);

export default Templates;
