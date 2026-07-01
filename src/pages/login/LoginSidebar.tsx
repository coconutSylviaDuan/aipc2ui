import React from "react";

const LoginSidebar: React.FC = () => {
  return (
    <div className="md:col-span-5 flex flex-col justify-between p-lg border-r border-outline-variant">
      <div>
        <div className="flex items-center gap-sm mb-xl">
          <div className="w-10 h-10 bg-primary flex items-center justify-center text-white">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" } as React.CSSProperties}>
              place
            </span>
          </div>
          <div>
            <h1 className="text-[20px] font-bold tracking-tight">苍穹AIPC客户端管理</h1>
            <p className="text-[12px] uppercase tracking-widest text-on-surface-variant">Middleware System</p>
          </div>
        </div>
        <div className="space-y-md">
          <h2 className="text-[30px] font-bold leading-tight">系统登录</h2>
          <p className="text-on-surface-variant">
            欢迎访问苍穹AIPC客户端管理终端。请使用您的受信任凭据初始化安全会话。
          </p>
        </div>
      </div>
      <div className="mt-xl pt-lg border-t border-outline-variant space-y-md">
        <div className="flex items-center gap-sm">
          <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" } as React.CSSProperties}>
            verified_user
          </span>
          <span className="text-[12px]">端到端加密已启用</span>
        </div>
        <div className="flex items-center gap-sm">
          <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" } as React.CSSProperties}>
            lan
          </span>
          <span className="text-[12px]">节点状态: 正常 (HK-04)</span>
        </div>
      </div>
    </div>
  );
};

export default LoginSidebar;
