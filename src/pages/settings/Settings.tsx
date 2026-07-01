import React from "react";
import Header from "../../components/layout/Header";

const Settings: React.FC = () => {
  return (
    <div className="ml-[280px] w-screen h-screen flex flex-col">
      <Header title="设置" />
      <main className="p-gutter overflow-y-auto">
        <div className="bg-white border border-outline-variant p-lg max-w-2xl">
          <h3 className="font-bold text-[16px] mb-md">系统设置</h3>
          <p className="text-[12px] text-on-surface-variant mb-lg">配置系统参数和偏好选项</p>
          <div className="space-y-md">
            <div className="flex items-center justify-between py-sm border-b border-outline-variant">
              <div>
                <div className="text-[14px] font-medium">界面语言</div>
                <div className="text-[11px] text-on-surface-variant">设置系统显示语言</div>
              </div>
              <select className="text-[12px] px-3 py-1 border border-outline-variant rounded bg-white">
                <option>中文（简体）</option>
                <option>English</option>
              </select>
            </div>
            <div className="flex items-center justify-between py-sm border-b border-outline-variant">
              <div>
                <div className="text-[14px] font-medium">自动保存</div>
                <div className="text-[11px] text-on-surface-variant">编辑内容自动保存间隔</div>
              </div>
              <select className="text-[12px] px-3 py-1 border border-outline-variant rounded bg-white">
                <option>30 秒</option>
                <option>60 秒</option>
                <option>关闭</option>
              </select>
            </div>
            <div className="flex items-center justify-between py-sm border-b border-outline-variant">
              <div>
                <div className="text-[14px] font-medium">通知提醒</div>
                <div className="text-[11px] text-on-surface-variant">审核与发布事件通知</div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" defaultChecked className="sr-only peer" />
                <div className="w-9 h-5 bg-outline-variant peer-checked:bg-primary rounded-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:peer-checked:translate-x-4 transition-all"></div>
              </label>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Settings;
