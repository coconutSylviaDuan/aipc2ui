import React, { useState } from "react";

interface LoginFormProps {
  onSubmit: () => void;
}

const LoginForm: React.FC<LoginFormProps> = ({ onSubmit }) => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => onSubmit(), 500);
    }, 1500);
  };

  return (
    <form className="space-y-xl" onSubmit={handleSubmit}>
      <div className="space-y-xs">
        <label className="text-[12px] text-on-surface-variant uppercase font-bold">账号名称</label>
        <input
          className="w-full py-2 border-b border-outline-variant focus:outline-none focus:border-primary bg-transparent"
          placeholder="Quant ID / Email"
          required
          type="text"
        />
      </div>
      <div className="space-y-xs">
        <label className="text-[12px] text-on-surface-variant uppercase font-bold">安全密码</label>
        <input
          className="w-full py-2 border-b border-outline-variant focus:outline-none focus:border-primary bg-transparent"
          placeholder="••••••••"
          required
          type="password"
        />
      </div>
      <div className="flex items-center justify-between">
        <label className="flex items-center gap-sm cursor-pointer">
          <input type="checkbox" className="rounded-none" />{" "}
          <span className="text-[12px]">记住设备</span>
        </label>
        <span className="text-[12px] text-on-surface-variant hover:text-primary transition-colors cursor-pointer">
          忘记密码？
        </span>
      </div>
      <button
        className={`w-full py-4 text-[12px] uppercase tracking-widest transition-all flex items-center justify-center gap-sm ${
          success ? "bg-secondary text-white" : "bg-primary text-white hover:opacity-90"
        }`}
        disabled={loading || success}
        type="submit"
      >
        {loading ? (
          <>
            <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
            <span>正在验证...</span>
          </>
        ) : success ? (
          <>
            <span className="material-symbols-outlined">check_circle</span>
            <span>验证成功</span>
          </>
        ) : (
          <>
            <span>初始化安全会话</span>
            <span className="material-symbols-outlined text-sm">login</span>
          </>
        )}
      </button>
    </form>
  );
};

export default LoginForm;
