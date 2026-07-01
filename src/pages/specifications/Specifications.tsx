import React, { useState } from "react";
import Header from "../../components/layout/Header";
import ApiDirectory from "./ApiDirectory";
import ApiDocViewer from "./ApiDocViewer";
import SchemaViewer from "./SchemaViewer";
import AiWhitelist from "./AiWhitelist";

const defaultApis = [
  { path: "POST /v2/trade/410411", name: "交易下单规范", status: "STABLE" as const },
  { path: "GET /v1/risk/exposure", name: "风险敞口查询接口", status: "LEGACY" as const },
];

const Specifications: React.FC = () => {
  const [specTab, setSpecTab] = useState<"doc" | "schema">("doc");

  return (
    <div className="ml-[280px] w-screen h-screen flex flex-col">
      <Header title="接口规范管理" />
      <main className="p-gutter overflow-y-auto">
        <div className="grid grid-cols-12 gap-lg">
          <div className="col-span-4 space-y-lg">
            <ApiDirectory items={defaultApis} />
            <AiWhitelist />
          </div>
          <div className="col-span-8 space-y-lg">
            <section className="bg-white border border-outline-variant rounded-sm flex flex-col h-[500px]">
              <div className="flex border-b border-outline-variant">
                <button
                  onClick={() => setSpecTab("doc")}
                  className={`px-lg py-sm text-[12px] ${
                    specTab === "doc" ? "border-t-2 border-primary bg-white font-bold" : "hover:bg-surface-container-low"
                  }`}
                >
                  文档编辑 (MD)
                </button>
                <button
                  onClick={() => setSpecTab("schema")}
                  className={`px-lg py-sm text-[12px] ${
                    specTab === "schema" ? "border-t-2 border-primary bg-white font-bold" : "hover:bg-surface-container-low"
                  }`}
                >
                  Schema 定义
                </button>
              </div>
              <div className="flex-1 p-md font-mono text-[13px] overflow-y-auto">
                {specTab === "doc" ? <ApiDocViewer /> : <SchemaViewer />}
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Specifications;
